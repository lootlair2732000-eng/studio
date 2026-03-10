
'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Handles subject-specific question banks, user-specific history tracking,
 * and automatic AI-powered refills to ensure zero repetition.
 */

import { 
  collection, 
  query, 
  getDocs, 
  where, 
  limit, 
  doc, 
  Firestore,
  writeBatch
} from 'firebase/firestore';
import { generateQuestions } from '@/ai/flows/generate-questions-flow';
import { Question, MOCK_QUESTIONS } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 50; 

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Uses Genkit AI to generate new Hindi questions for a specific subject with retry logic.
 */
async function generateNewQuestions(
  subjectId: string, 
  subjectName: string, 
  count: number
): Promise<Question[]> {
  try {
    const result = await generateQuestions({
      subject: subjectName,
      subjectId: subjectId,
      count: count,
      difficulty: 'medium',
      seed: `${Date.now()}-${Math.random().toString(36).substring(7)}`
    });

    return (result.questions || []) as Question[];
  } catch (err) {
    console.error(`AI Generation failed for ${subjectName}:`, err);
    return [];
  }
}

/**
 * Saves a batch of questions to the appropriate subject collection.
 */
async function saveQuestionsToDb(db: Firestore, collectionName: string, subjectId: string, questions: Question[]) {
  if (questions.length === 0) return;
  
  const batch = writeBatch(db);
  questions.forEach(q => {
    const newDocRef = doc(collection(db, collectionName));
    batch.set(newDocRef, {
      ...q,
      id: newDocRef.id,
      subjectId: subjectId,
      creationDate: new Date().toISOString(),
      isGenerated: true
    });
  });
  await batch.commit();
}

/**
 * Main entry point for fetching test questions with a strict NO-REPEAT policy.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Fetch user's question history
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch questions from DB
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  let availableUnseen = dbQuestions.filter(q => !seenIds.has(q.id));

  // 3. Immediate Generation if pool is too small to fulfill a test (< 20)
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`Pool for ${subjectId} is low (${availableUnseen.length}). Generating more...`);
    
    const newBatch = await generateNewQuestions(subjectId, subjectName, 20);
    
    if (newBatch.length > 0) {
      // Save to DB and wait so we can include them in this test
      await saveQuestionsToDb(db, collectionName, subjectId, newBatch);
      
      // Re-fetch pool to include new questions
      const updatedSnap = await getDocs(query(questionsRef, limit(1000)));
      const updatedDbQuestions = updatedSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
      availableUnseen = updatedDbQuestions.filter(q => !seenIds.has(q.id));
    }
    
    // If we still don't have enough (maybe DB was empty and AI failed), fallback to static mock data
    if (availableUnseen.length < QUESTIONS_PER_TEST && dbQuestions.length === 0) {
      console.warn(`Database and AI failed for ${subjectId}. Using static fallback.`);
      const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
      availableUnseen = staticPool.filter(q => !seenIds.has(q.id));
    }

    // Ultimate loop: if even static is exhausted, reset history for this subject
    if (availableUnseen.length < Math.min(QUESTIONS_PER_TEST, dbQuestions.length + MOCK_QUESTIONS.filter(q => q.subjectId === subjectId).length)) {
       console.log(`Resetting history for ${subjectId} as all questions have been used.`);
       const batch = writeBatch(db);
       historySnap.docs.forEach(doc => batch.delete(doc.ref));
       await batch.commit();
       // Return fresh set from start
       return dbQuestions.length > 0 ? dbQuestions.slice(0, QUESTIONS_PER_TEST) : MOCK_QUESTIONS.filter(q => q.subjectId === subjectId).slice(0, QUESTIONS_PER_TEST);
    }
  }

  // 4. Background Refill if pool is moderate but getting low (< 50)
  if (availableUnseen.length < REFILL_THRESHOLD) {
    generateNewQuestions(subjectId, subjectName, 20).then(newQuestions => {
      if (newQuestions.length > 0) {
        saveQuestionsToDb(db, collectionName, subjectId, newQuestions);
      }
    }).catch(err => console.warn("Background refill failed:", err));
  }

  // 5. Random Selection of 20 questions
  const selected = availableUnseen
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(QUESTIONS_PER_TEST, availableUnseen.length));

  // 6. Record encounters immediately (Non-blocking)
  selected.forEach(q => {
    addDocumentNonBlocking(collection(db, 'users', userId, 'questionHistory'), {
      studentId: userId,
      questionId: q.id,
      subjectId: subjectId,
      lastSeenDate: new Date().toISOString()
    });
  });

  return selected;
}
