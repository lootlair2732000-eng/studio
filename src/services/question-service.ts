'use client';
/**
 * @fileOverview Service for managing mock test questions, history, and AI generation with a strict no-repeat policy.
 */

import { 
  collection, 
  query, 
  getDocs, 
  where, 
  limit, 
  doc, 
  Firestore,
  writeBatch,
  getDoc,
  deleteDoc
} from 'firebase/firestore';
import { generateQuestions, GenerateQuestionsOutput } from '@/ai/flows/generate-questions-flow';
import { Question, MOCK_QUESTIONS } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 40; 
const MAX_AI_RETRIES = 3;

/** 
 * Maps subject IDs to their respective Firestore collection names.
 */
const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Helper to retry AI generation with exponential backoff or simple delay.
 */
async function generateQuestionsWithRetry(input: any, retries = MAX_AI_RETRIES): Promise<GenerateQuestionsOutput | null> {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await generateQuestions(input);
      if (result && result.questions && result.questions.length > 0) {
        return result;
      }
    } catch (err) {
      console.warn(`AI Generation attempt ${i + 1} failed:`, err);
      if (i === retries - 1) throw err;
      // Wait a bit before retrying (1s, 2s, 3s...)
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
  return null;
}

/**
 * Fetches 20 unique questions for a specific subject, ensuring no repetition for the user.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Get user's seen question history
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch available questions from Firestore
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  let availableQuestions = dbQuestions.filter(q => !seenIds.has(q.id));

  // 3. AI Refill Logic: If pool is low, try to refill in background (non-blocking for this test if we have enough)
  if (dbQuestions.length < 50 || availableQuestions.length < REFILL_THRESHOLD) {
    console.log("Pool low, attempting AI refill...");
    generateQuestionsWithRetry({
      subject: subjectName,
      subjectId: subjectId,
      count: 20,
      difficulty: 'medium'
    }).then(async (aiResult) => {
      if (aiResult?.questions) {
        const batch = writeBatch(db);
        aiResult.questions.forEach((q: any) => {
          const newDocRef = doc(collection(db, collectionName));
          batch.set(newDocRef, {
            ...q,
            id: newDocRef.id,
            creationDate: new Date().toISOString(),
            isGenerated: true
          });
        });
        await batch.commit();
      }
    }).catch(err => console.error("Background AI generation refill failed:", err));
  }

  // 4. Critical Fallback: If we don't have enough UNSEEN questions in DB
  if (availableQuestions.length < QUESTIONS_PER_TEST) {
    try {
      // Try immediate AI generation with retries
      const aiResult = await generateQuestionsWithRetry({
        subject: subjectName,
        subjectId: subjectId,
        count: 20,
        difficulty: 'medium'
      });
      
      if (aiResult?.questions) {
        const batch = writeBatch(db);
        const newQuestions: Question[] = [];
        aiResult.questions.forEach((q: any) => {
          const newDocRef = doc(collection(db, collectionName));
          const qData = {
            ...q,
            id: newDocRef.id,
            creationDate: new Date().toISOString(),
            isGenerated: true
          };
          batch.set(newDocRef, qData);
          newQuestions.push(qData as Question);
        });
        await batch.commit();
        availableQuestions = [...availableQuestions, ...newQuestions];
      }
    } catch (aiErr) {
      console.error("AI Generation failed after retries. Falling back to local static pool.", aiErr);
      // Fallback to static MOCK_QUESTIONS but still respect no-repeat
      const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId && !seenIds.has(q.id));
      availableQuestions = [...availableQuestions, ...staticPool];
    }
  }

  // 5. Final Reset Logic: If even after AI and static fallback we don't have enough UNSEEN questions
  if (availableQuestions.length < QUESTIONS_PER_TEST) {
    console.log("No unique questions left. Resetting history for this subject.");
    
    // Clear history in DB
    const batch = writeBatch(db);
    historySnap.docs.forEach(histDoc => batch.delete(histDoc.ref));
    await batch.commit();
    
    // Combine everything we have (DB + Static)
    const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
    availableQuestions = [...dbQuestions, ...staticPool];
  }

  // 6. Final Pick
  const finalQuestions = availableQuestions
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_TEST);

  // 7. Save to history
  finalQuestions.forEach(q => {
    addDocumentNonBlocking(collection(db, 'users', userId, 'questionHistory'), {
      studentId: userId,
      questionId: q.id,
      subjectId: subjectId,
      lastSeenDate: new Date().toISOString()
    });
  });

  return finalQuestions;
}
