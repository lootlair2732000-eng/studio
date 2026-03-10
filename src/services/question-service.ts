
'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Implements a strict no-repeat logic by deterministically excluding seen question IDs.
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
const REFILL_THRESHOLD = 50; // Generate more questions when available unseen drops below 50

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Uses Genkit AI to generate new high-quality Hindi questions with automatic retries.
 */
async function generateNewQuestions(
  subjectId: string, 
  subjectName: string, 
  count: number,
  retries = 3
): Promise<Question[]> {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const result = await generateQuestions({
        subject: subjectName,
        subjectId: subjectId,
        count: count,
        difficulty: 'medium',
        seed: `${Date.now()}-${Math.random().toString(36).substring(7)}`
      });

      if (result.questions && result.questions.length > 0) {
        return result.questions as Question[];
      }
    } catch (err) {
      console.warn(`AI Generation attempt ${attempt + 1} failed for ${subjectName}:`, err);
      if (attempt < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1))); 
      }
    }
  }
  return [];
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
  userId: string | null, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Fetch ALL history for this user and subject to ensure deterministic exclusion
  let seenIds = new Set<string>();
  let historySnap: any = null;

  if (userId) {
    const historyRef = collection(db, 'users', userId, 'questionHistory');
    const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
    historySnap = await getDocs(historyQuery);
    seenIds = new Set(historySnap.docs.map((doc: any) => doc.data().questionId));
  } else {
    if (typeof window !== 'undefined') {
      const sessionHistory = sessionStorage.getItem(`guest_history_${subjectId}`);
      if (sessionHistory) {
        seenIds = new Set(JSON.parse(sessionHistory));
      }
    }
  }

  // 2. Fetch current questions from the subject's collection (limit to 5000 as per requirement)
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(5000))); 
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  // 3. Combine with high-quality static mock data
  const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  const totalPool = [...dbQuestions, ...staticPool];
  
  // De-duplicate by ID for internal safety
  const uniquePoolMap = new Map();
  totalPool.forEach(q => uniquePoolMap.set(q.id, q));
  const finalPool = Array.from(uniquePoolMap.values());

  // 4. Calculate available unseen pool
  let availableUnseen = finalPool.filter(q => !seenIds.has(q.id));

  // 5. Proactive AI Refill & Exhaustion Management
  // If unseen pool is critically low, trigger background growth
  if (availableUnseen.length < REFILL_THRESHOLD && finalPool.length < 5000) {
     generateNewQuestions(subjectId, subjectName, 30).then(newBatch => {
       if (newBatch.length > 0) {
         saveQuestionsToDb(db, collectionName, subjectId, newBatch);
       }
     });
  }

  // If we literally don't have enough unseen questions to form a test (20)
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.warn(`Exhausted all available unique questions for ${subjectId}. A cycle reset is required.`);
    
    // Only reset if we actually have questions in the pool.
    if (finalPool.length >= QUESTIONS_PER_TEST) {
       if (userId && historySnap) {
         const batch = writeBatch(db);
         historySnap.docs.forEach((doc: any) => batch.delete(doc.ref));
         await batch.commit();
       } else if (typeof window !== 'undefined') {
         sessionStorage.removeItem(`guest_history_${subjectId}`);
       }
       availableUnseen = finalPool;
    } else {
       // Truly empty? Generate immediately and wait.
       const emergencyBatch = await generateNewQuestions(subjectId, subjectName, 20);
       if (emergencyBatch.length > 0) {
         await saveQuestionsToDb(db, collectionName, subjectId, emergencyBatch);
         availableUnseen = emergencyBatch;
       } else {
         // Ultimate fallback: Use static pool even if seen
         availableUnseen = staticPool;
       }
    }
  }

  // 6. Select 20 Random Questions from the UNSEEN set
  const shuffled = [...availableUnseen];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  const selected = shuffled.slice(0, Math.min(QUESTIONS_PER_TEST, shuffled.length));

  // 7. Log selected questions to History immediately (Non-blocking)
  if (userId) {
    selected.forEach(q => {
      addDocumentNonBlocking(collection(db, 'users', userId, 'questionHistory'), {
        studentId: userId,
        questionId: q.id,
        subjectId: subjectId,
        lastSeenDate: new Date().toISOString()
      });
    });
  } else if (typeof window !== 'undefined') {
    const currentHistoryArr = Array.from(seenIds);
    selected.forEach(q => {
      if (!currentHistoryArr.includes(q.id)) currentHistoryArr.push(q.id);
    });
    sessionStorage.setItem(`guest_history_${subjectId}`, JSON.stringify(currentHistoryArr.slice(-5000))); 
  }

  return selected;
}
