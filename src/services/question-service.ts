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
  writeBatch,
  addDoc
} from 'firebase/firestore';
import { generateQuestions } from '@/ai/flows/generate-questions-flow';
import { Question, MOCK_QUESTIONS } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 50; // Trigger background refill when unseen pool is low

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Uses Genkit AI to generate new Hindi questions for a specific subject.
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
    console.error("AI Generation failed:", err);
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
      id: newDocRef.id, // Overwrite with Firestore ID for consistency
      subjectId: subjectId,
      creationDate: new Date().toISOString(),
      isGenerated: true
    });
  });
  await batch.commit();
}

/**
 * Main entry point for fetching test questions with a strict NO-REPEAT policy.
 * 1. Fetches user's question history for the subject.
 * 2. Fetches all available questions from the subject's collection.
 * 3. Filters out seen questions.
 * 4. If unseen < 20, generates new questions immediately and saves them.
 * 5. Randomly selects 20 questions and records them in history.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Fetch user's question history (Used IDs)
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch all questions from the subject bank (Limit to 1000 for efficiency)
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  let availableUnseen = dbQuestions.filter(q => !seenIds.has(q.id));

  // 3. Immediate Generation if pool is too small to fulfill a test
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`Unseen pool low (${availableUnseen.length}). Generating new questions for ${subjectId}...`);
    
    // Generate 20 new questions immediately
    const newBatch = await generateNewQuestions(subjectId, subjectName, 20);
    
    if (newBatch.length > 0) {
      await saveQuestionsToDb(db, collectionName, subjectId, newBatch);
      
      // Re-fetch to get the newly saved questions with their real IDs
      const updatedSnap = await getDocs(query(questionsRef, limit(1000)));
      const updatedDbQuestions = updatedSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
      availableUnseen = updatedDbQuestions.filter(q => !seenIds.has(q.id));
    }
    
    // If still < 20 after generation (e.g., AI failure), reset history as ultimate fallback
    if (availableUnseen.length < QUESTIONS_PER_TEST && dbQuestions.length >= QUESTIONS_PER_TEST) {
      console.log("Resetting history for subject:", subjectId);
      const batch = writeBatch(db);
      historySnap.docs.forEach(doc => batch.delete(doc.ref));
      await batch.commit();
      availableUnseen = dbQuestions;
    }
  }

  // 4. Background Refill if pool is moderate but getting low
  if (availableUnseen.length < REFILL_THRESHOLD) {
    generateNewQuestions(subjectId, subjectName, 30).then(newQuestions => {
      if (newQuestions.length > 0) {
        saveQuestionsToDb(db, collectionName, subjectId, newQuestions);
      }
    }).catch(err => console.warn("Background refill failed:", err));
  }

  // 5. Final Fallback to Static Data if database is completely empty (Fresh start)
  if (availableUnseen.length < QUESTIONS_PER_TEST && dbQuestions.length === 0) {
    const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
    availableUnseen = staticPool.length > 0 ? staticPool : MOCK_QUESTIONS.slice(0, 20);
  }

  // 6. Random Selection of 20 questions
  const selected = availableUnseen
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(QUESTIONS_PER_TEST, availableUnseen.length));

  // 7. RECORD ENCOUNTERS IMMEDIATELY (Non-blocking but before returning results)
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
