
'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Handles subject-specific question banks, user-specific history tracking,
 * and automatic AI-powered refills with retry logic.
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
 * Uses Genkit AI to generate new Hindi questions with automatic retries.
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
        await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1))); // Exponential backoff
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

  // 1. Get history (User-based or Session-based)
  let seenIds = new Set<string>();
  let historySnap: any = null;

  if (userId) {
    const historyRef = collection(db, 'users', userId, 'questionHistory');
    const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
    historySnap = await getDocs(historyQuery);
    seenIds = new Set(historySnap.docs.map((doc: any) => doc.data().questionId));
  } else {
    // Guest fallback: use session storage for current session repetition prevention
    if (typeof window !== 'undefined') {
      const sessionHistory = sessionStorage.getItem(`guest_history_${subjectId}`);
      if (sessionHistory) {
        seenIds = new Set(JSON.parse(sessionHistory));
      }
    }
  }

  // 2. Fetch questions from DB
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  let availableUnseen = dbQuestions.filter(q => !seenIds.has(q.id));

  // 3. AI Refill Logic
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`Pool for ${subjectId} is low. Generating more via AI...`);
    
    const newBatch = await generateNewQuestions(subjectId, subjectName, 20);
    
    if (newBatch.length > 0) {
      // Save to DB and wait
      await saveQuestionsToDb(db, collectionName, subjectId, newBatch);
      
      // Re-fetch to include new ones
      const updatedSnap = await getDocs(query(questionsRef, limit(1000)));
      const updatedDbQuestions = updatedSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
      availableUnseen = updatedDbQuestions.filter(q => !seenIds.has(q.id));
    }
  }

  // 4. Final Fallback to Mock Data if DB is still empty
  if (availableUnseen.length < QUESTIONS_PER_TEST && dbQuestions.length === 0) {
    const staticPool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
    availableUnseen = staticPool.filter(q => !seenIds.has(q.id));
  }

  // 5. If everything is exhausted, reset history
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    console.log(`All questions seen for ${subjectId}. Resetting history.`);
    if (userId && historySnap) {
      const batch = writeBatch(db);
      historySnap.docs.forEach((doc: any) => batch.delete(doc.ref));
      await batch.commit();
    } else if (typeof window !== 'undefined') {
      sessionStorage.removeItem(`guest_history_${subjectId}`);
    }
    // Return a fresh set from DB
    availableUnseen = dbQuestions.length >= QUESTIONS_PER_TEST ? dbQuestions : MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  }

  // 6. Select 20 Random Questions
  const selected = availableUnseen
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.min(QUESTIONS_PER_TEST, availableUnseen.length));

  // 7. Save to History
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
    const newHistory = Array.from(seenIds);
    selected.forEach(q => newHistory.push(q.id));
    sessionStorage.setItem(`guest_history_${subjectId}`, JSON.stringify(newHistory.slice(-200))); // keep last 200
  }

  return selected;
}
