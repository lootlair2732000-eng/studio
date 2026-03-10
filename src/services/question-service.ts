
'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Handles subject-specific question banks, user-specific history tracking,
 * and automatic AI-powered refills with robust scaling logic.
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
const REFILL_THRESHOLD = 40; // Generate more questions when available unseen drops below 40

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
 * Optimized for scaling to 5,000+ questions.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string | null, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Get history (User-based or Session-based)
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

  // 2. Fetch all current questions from DB (limited for performance, but scalable)
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(2000))); 
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  // 3. Combine with static mock data for initial pool variety
  const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  const totalPool = [...dbQuestions, ...staticPool];
  
  let availableUnseen = totalPool.filter(q => !seenIds.has(q.id));

  // 4. Proactive AI Refill Logic
  // If we have fewer than 40 questions left unseen, trigger generation to grow the bank
  if (availableUnseen.length < REFILL_THRESHOLD) {
    console.log(`Pool for ${subjectId} is low (${availableUnseen.length} left). Scaling database with AI...`);
    const newBatch = await generateNewQuestions(subjectId, subjectName, 20);
    
    if (newBatch.length > 0) {
      await saveQuestionsToDb(db, collectionName, subjectId, newBatch);
      // Re-fetch to include newly generated questions
      const updatedSnap = await getDocs(query(questionsRef, limit(2000)));
      const updatedDbQuestions = updatedSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
      availableUnseen = [...updatedDbQuestions, ...staticPool].filter(q => !seenIds.has(q.id));
    }
  }

  // 5. Final fallback: If unseen is still less than 20 after refill attempts, reset history
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.warn(`Exhausted all questions for ${subjectId}. Resetting history for cycle.`);
    if (userId && historySnap) {
      const batch = writeBatch(db);
      historySnap.docs.forEach((doc: any) => batch.delete(doc.ref));
      await batch.commit();
    } else if (typeof window !== 'undefined') {
      sessionStorage.removeItem(`guest_history_${subjectId}`);
    }
    availableUnseen = totalPool;
  }

  // 6. Select 20 Random Questions
  const selected = availableUnseen
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_TEST);

  // 7. Save to History (Non-blocking)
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
    sessionStorage.setItem(`guest_history_${subjectId}`, JSON.stringify(currentHistoryArr.slice(-500))); 
  }

  return selected;
}
