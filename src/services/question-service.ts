'use client';
/**
 * @fileOverview Service for managing mock test questions, history, and AI generation.
 */

import { 
  collection, 
  query, 
  getDocs, 
  where, 
  limit, 
  doc, 
  setDoc, 
  Firestore,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore';
import { generateQuestions } from '@/ai/flows/generate-questions-flow';
import { Question } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 50; // Generate more if unused pool is below this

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
 * Fetches 20 unique questions for a specific subject, ensuring no repetition for the user.
 * If the pool is low, it triggers AI generation and saves new questions to the database.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Get user's seen question history for this subject
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch all available questions for this subject (capped at a reasonable pool size for filtering)
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(500)));
  
  let availableQuestions = questionsSnap.docs
    .map(doc => ({ ...doc.data(), id: doc.id } as Question))
    .filter(q => !seenIds.has(q.id));

  // 3. Check if we need to refill the database via AI
  if (availableQuestions.length < REFILL_THRESHOLD) {
    console.log(`Pool low (${availableQuestions.length}). Generating fresh AI questions...`);
    try {
      const aiResult = await generateQuestions({
        subject: subjectName,
        subjectId: subjectId,
        count: 20,
        difficulty: 'medium'
      });

      if (aiResult?.questions) {
        // Save new questions to the subject collection
        const batch = writeBatch(db);
        aiResult.questions.forEach((q: any) => {
          const newDocRef = doc(collection(db, collectionName));
          batch.set(newDocRef, {
            ...q,
            id: newDocRef.id,
            creationDate: new Date().toISOString(),
            isGenerated: true
          });
          // Add to our available list for this immediate session
          availableQuestions.push({ ...q, id: newDocRef.id } as Question);
        });
        await batch.commit();
      }
    } catch (error) {
      console.error("AI Refill failed:", error);
    }
  }

  // 4. If still empty (e.g., brand new DB or AI failed), and we have NO static fallback, 
  // we might need to reset history if the user has literally seen everything.
  if (availableQuestions.length === 0 && seenIds.size > 0) {
    console.log("User has seen all questions. Resetting history for this subject...");
    // In a real app, you'd delete history docs here. For now, we'll just ignore the filter.
    availableQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  }

  // 5. Pick 20 random ones
  const finalQuestions = [...availableQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_TEST);

  // 6. Log these as "seen" in history (non-blocking)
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
