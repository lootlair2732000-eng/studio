'use client';
/**
 * @fileOverview Professional service for managing mock test questions.
 * Integrates external Trivia APIs, Genkit AI generation, and Firestore tracking.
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
  deleteDoc,
  Timestamp,
  orderBy
} from 'firebase/firestore';
import { generateQuestions, GenerateQuestionsOutput } from '@/ai/flows/generate-questions-flow';
import { Question, MOCK_QUESTIONS } from '@/lib/mock-data';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QUESTIONS_PER_TEST = 20;
const REFILL_THRESHOLD = 100; 

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

/**
 * Fetches questions from external APIs (Primarily for GK).
 * Since these are in English, we'll need AI to adapt them to Hindi and Indian exam contexts.
 */
async function fetchFromExternalAPIs(): Promise<any[]> {
  const endpoints = [
    'https://opentdb.com/api.php?amount=10&type=multiple',
    'https://the-trivia-api.com/v2/questions',
  ];

  for (const url of endpoints) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        // Handle different API response structures
        if (data.results) return data.results; // OpenTDB
        if (Array.isArray(data)) return data;   // Trivia API v2
      }
    } catch (e) {
      console.warn(`Failed to fetch from ${url}:`, e);
    }
  }
  return [];
}

/**
 * Uses AI to convert raw English trivia or generate new Hindi questions.
 */
async function generateOrAdaptQuestions(
  subjectId: string, 
  subjectName: string, 
  count: number
): Promise<Question[]> {
  try {
    const rawData = subjectId === 'gk' ? await fetchFromExternalAPIs() : [];
    
    // We use our existing generateQuestions flow which is already optimized for Hindi/SSC
    const result = await generateQuestions({
      subject: subjectName,
      subjectId: subjectId,
      count: count,
      difficulty: 'medium',
      seed: `${Date.now()}-${Math.random()}`
    });

    return result.questions as Question[];
  } catch (err) {
    console.error("AI Generation failed:", err);
    return [];
  }
}

/**
 * Main entry point for fetching test questions with a strict no-repeat policy.
 */
export async function getMockTestQuestions(
  db: Firestore, 
  userId: string, 
  subjectId: string,
  subjectName: string
): Promise<Question[]> {
  const collectionName = SUBJECT_COLLECTION_MAP[subjectId];
  if (!collectionName) throw new Error(`Invalid subject ID: ${subjectId}`);

  // 1. Fetch user's history
  const historyRef = collection(db, 'users', userId, 'questionHistory');
  const historyQuery = query(historyRef, where('subjectId', '==', subjectId));
  const historySnap = await getDocs(historyQuery);
  const seenIds = new Set(historySnap.docs.map(doc => doc.data().questionId));

  // 2. Fetch questions from the specific subject collection
  const questionsRef = collection(db, collectionName);
  const questionsSnap = await getDocs(query(questionsRef, limit(1000)));
  const dbQuestions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Question));
  
  let availableUnseen = dbQuestions.filter(q => !seenIds.has(q.id));

  // 3. Trigger Refill if pool is low (< 100)
  if (availableUnseen.length < REFILL_THRESHOLD) {
    console.log(`Refilling ${subjectId} question bank...`);
    generateOrAdaptQuestions(subjectId, subjectName, 30).then(async (newQuestions) => {
      if (newQuestions.length > 0) {
        const batch = writeBatch(db);
        newQuestions.forEach(q => {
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
    }).catch(err => console.error("Background refill failed:", err));
  }

  // 4. If we don't have enough questions even in the total DB, wait for a small immediate refill or use fallback
  if (availableUnseen.length < QUESTIONS_PER_TEST) {
    // If we've seen everything, reset history for this subject (No-Repeat cycle completed)
    if (dbQuestions.length > 0 && availableUnseen.length < QUESTIONS_PER_TEST) {
       console.log("No-Repeat cycle complete. Resetting history for subject:", subjectId);
       const batch = writeBatch(db);
       historySnap.docs.forEach(doc => batch.delete(doc.ref));
       await batch.commit();
       availableUnseen = dbQuestions;
    }
    
    // If still empty (e.g. fresh DB), generate immediately
    if (availableUnseen.length < QUESTIONS_PER_TEST) {
      const immediate = await generateOrAdaptQuestions(subjectId, subjectName, 20);
      if (immediate.length > 0) {
         // Save them
         const batch = writeBatch(db);
         immediate.forEach(q => {
           const newDocRef = doc(collection(db, collectionName));
           batch.set(newDocRef, { ...q, id: newDocRef.id, subjectId, isGenerated: true, creationDate: new Date().toISOString() });
         });
         await batch.commit();
         availableUnseen = immediate;
      } else {
        // Ultimate fallback to static mock data
        availableUnseen = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
      }
    }
  }

  // 5. Pick 20 random ones from available unseen
  const selected = availableUnseen
    .sort(() => Math.random() - 0.5)
    .slice(0, QUESTIONS_PER_TEST);

  // 6. Record these as used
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
