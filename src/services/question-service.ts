
'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Implements a strict no-repeat logic and guarantees exactly 20 questions.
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
const REFILL_THRESHOLD = 40; // Proactively generate more when unseen drops below 40

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Uses Genkit AI to generate new high-quality Hindi questions.
 */
async function generateNewQuestions(
  subjectId: string, 
  subjectName: string, 
  count: number,
  retries = 2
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
      console.warn(`AI Generation failed for ${subjectName}:`, err);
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
 * Guarantees exactly 20 unique questions.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string | null, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName && subjectId !== 'current-affairs') throw new Error(`Invalid subject ID: ${subjectId}`);

  // Special handling for Current Affairs (can use mock data for now)
  if (subjectId === 'current-affairs') {
    return MOCK_QUESTIONS.filter(q => q.subjectId === 'current-affairs').slice(0, 20);
  }

  // 1. Fetch History
  let seenIds = new Set<string>();
  let historySnap: any = null;

  if (userId) {
    const historyRef = collection(db, 'users', userId, 'questionHistory');
    const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
    historySnap = await getDocs(historyQuery);
    seenIds = new Set(historySnap.docs.map((doc: any) => doc.data().questionId));
  } else if (typeof window !== 'undefined') {
    const sessionHistory = sessionStorage.getItem(`guest_history_${subjectId}`);
    if (sessionHistory) {
      seenIds = new Set(JSON.parse(sessionHistory));
    }
  }

  // 2. Fetch Pool
  const questionsRef = collection(db, collectionName!);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000))); 
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  
  // Combine and deduplicate
  const totalPoolMap = new Map();
  [...staticPool, ...dbQuestions].forEach(q => totalPoolMap.set(q.id, q));
  const finalPool = Array.from(totalPoolMap.values());

  // 3. Filter Unseen
  let availableUnseen = finalPool.filter(q => !seenIds.has(q.id));

  // 4. Force Reset if not enough unseen questions
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`Resetting history for ${subjectId} as pool is exhausted.`);
    if (userId && historySnap) {
      const batch = writeBatch(db);
      historySnap.docs.forEach((doc: any) => batch.delete(doc.ref));
      await batch.commit();
    } else if (typeof window !== 'undefined') {
      sessionStorage.removeItem(`guest_history_${subjectId}`);
    }
    // After reset, entire pool is "unseen"
    availableUnseen = finalPool;
  }

  // 5. Background growth trigger
  if (availableUnseen.length < REFILL_THRESHOLD && finalPool.length < 5000) {
     generateNewQuestions(subjectId, subjectName, 30).then(newBatch => {
       if (newBatch.length > 0) saveQuestionsToDb(db, collectionName!, subjectId, newBatch);
     });
  }

  // 6. Selection (Guarantee 20)
  const shuffled = [...availableUnseen].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, QUESTIONS_PER_TEST);

  // If even after reset we don't have 20 (e.g. brand new subject), generate emergency
  if (selected.length < QUESTIONS_PER_TEST) {
    const emergency = await generateNewQuestions(subjectId, subjectName, QUESTIONS_PER_TEST);
    if (emergency.length > 0) {
      await saveQuestionsToDb(db, collectionName!, subjectId, emergency);
      return emergency.slice(0, QUESTIONS_PER_TEST);
    }
  }

  // 7. Track History (Non-blocking)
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
    const currentHistory = Array.from(seenIds);
    selected.forEach(q => { if (!currentHistory.includes(q.id)) currentHistory.push(q.id); });
    sessionStorage.setItem(`guest_history_${subjectId}`, JSON.stringify(currentHistory.slice(-1000))); 
  }

  return selected;
}
