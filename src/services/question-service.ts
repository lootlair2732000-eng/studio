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
import { generateQuestions } from '@/ai/flows/generate-questions-flow';
import { Question } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 40; // Generate more if unused pool is below this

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
 * Once all questions in a subject are seen, the history is reset for that user/subject.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Get user's seen question history for this specific subject
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch available questions for this subject
  // Note: For extreme scalability, we fetch a limited pool (e.g. 1000) to filter client-side.
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  
  const allQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  let availableQuestions = allQuestions.filter(q => !seenIds.has(q.id));

  // 3. Handle Pool Depletion: If user has seen everything, reset history
  if (availableQuestions.length === 0 && allQuestions.length > 0) {
    console.log(`User has seen all ${allQuestions.length} questions in ${subjectName}. Resetting history...`);
    
    // Batch delete history for this subject
    const batch = writeBatch(db);
    historySnap.docs.forEach(histDoc => batch.delete(histDoc.ref));
    await batch.commit();
    
    // Now all questions are available again
    availableQuestions = allQuestions;
  }

  // 4. Trigger AI Refill if the pool is dangerously low (to keep the bank growing)
  if (availableQuestions.length < REFILL_THRESHOLD) {
    console.log(`Unused pool low (${availableQuestions.length}). Triggering AI background refill...`);
    // We initiate generation but don't strictly await it if we already have enough for this test
    generateQuestions({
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
        console.log(`Refilled ${collectionName} with 20 new AI questions.`);
      }
    }).catch(err => console.error("Background AI generation failed:", err));
  }

  // 5. If we still don't have enough (e.g. brand new subject), generate immediately
  if (availableQuestions.length < QUESTIONS_PER_TEST) {
    const aiResult = await generateQuestions({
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
  }

  // 6. Pick 20 random ones from the available pool
  const finalQuestions = availableQuestions
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_TEST);

  // 7. Log these as "seen" in history (non-blocking)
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
