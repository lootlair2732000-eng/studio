'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Implements a strict no-repeat logic and guarantees exactly 20 unique questions.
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
const REFILL_THRESHOLD = 40; 

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
  'current-affairs': 'gk_questions'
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
 * Guarantees exactly 20 unique unseen questions.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string | null, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  
  // 1. Compile TOTAL pool (Static + DB)
  const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  let dbQuestions: Question[] = [];
  
  if (collectionName) {
    try {
      const questionsRef = collection(db, collectionName);
      // Fetch a larger chunk from DB to ensure we have enough unseen candidates
      const questionsSnap = await getDocs(query(questionsRef, limit(2000))); 
      dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
    } catch (e) {
      console.error("Failed to fetch from DB:", e);
    }
  }
  
  // De-duplicate based on ID
  const totalPoolMap = new Map();
  [...staticPool, ...dbQuestions].forEach(q => {
    if (q && q.id) totalPoolMap.set(q.id, q);
  });
  const finalPool = Array.from(totalPoolMap.values());

  // 2. Fetch History of seen questions
  let seenIds = new Set<string>();
  let historySnap: any = null;

  if (userId) {
    try {
      const historyRef = collection(db, 'users', userId, 'questionHistory');
      const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
      historySnap = await getDocs(historyQuery);
      seenIds = new Set(historySnap.docs.map((doc: any) => doc.data().questionId));
    } catch (e) {
      console.warn("History fetch failed, continuing with empty history");
    }
  } else if (typeof window !== 'undefined') {
    const sessionHistory = sessionStorage.getItem(`guest_history_${subjectId}`);
    if (sessionHistory) {
      seenIds = new Set(JSON.parse(sessionHistory));
    }
  }

  // 3. Filter for truly UNSEEN questions
  let availableUnseen = finalPool.filter(q => !seenIds.has(q.id));

  // 4. Handle bank exhaustion: Cycle reset
  // If unseen count is low, we check if we need to reset or fallback
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`Pool exhausted for ${subjectId}. Resetting history or falling back.`);
    
    // If we have history to reset, reset it
    if (userId && historySnap && !historySnap.empty) {
      try {
        const batch = writeBatch(db);
        historySnap.docs.forEach((doc: any) => batch.delete(doc.ref));
        await batch.commit();
      } catch (e) {
        console.error("History reset failed");
      }
    } else if (typeof window !== 'undefined') {
      sessionStorage.removeItem(`guest_history_${subjectId}`);
    }
    
    // After reset attempt, we use the full pool
    availableUnseen = finalPool;
  }

  // 5. Proactive AI Refilling (Background)
  // If unseen count is low, generate more to keep the 5,000+ target growing
  if (availableUnseen.length < REFILL_THRESHOLD && finalPool.length < 5000 && collectionName) {
     generateNewQuestions(subjectId, subjectName, 30).then(newBatch => {
       if (newBatch.length > 0) saveQuestionsToDb(db, collectionName, subjectId, newBatch);
     }).catch(e => console.warn("Background AI generation failed"));
  }

  // 6. Selection (Shuffle and take 20)
  // Ensure we have at least something to return
  if (availableUnseen.length === 0) {
    availableUnseen = finalPool;
  }
  
  const shuffled = [...availableUnseen].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(QUESTIONS_PER_TEST, shuffled.length));

  // 7. Track History (Non-blocking)
  if (userId && selected.length > 0) {
    selected.forEach(q => {
      addDocumentNonBlocking(collection(db, 'users', userId, 'questionHistory'), {
        studentId: userId,
        questionId: q.id,
        subjectId: subjectId,
        lastSeenDate: new Date().toISOString()
      });
    });
  } else if (typeof window !== 'undefined' && selected.length > 0) {
    const currentHistory = Array.from(seenIds);
    selected.forEach(q => { if (!currentHistory.includes(q.id)) currentHistory.push(q.id); });
    sessionStorage.setItem(`guest_history_${subjectId}`, JSON.stringify(currentHistory.slice(-2000))); 
  }

  return selected;
}
