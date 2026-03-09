'use server';
/**
 * @fileOverview A Genkit flow for generating unique multiple-choice questions for competitive exams.
 *
 * - generateQuestions - Function to trigger the AI question generation.
 * - GenerateQuestionsInput - Input schema for generation parameters.
 * - GenerateQuestionsOutput - Output schema containing the generated questions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionSchema = z.object({
  id: z.string().describe('A unique identifier for the question.'),
  questionText: z.string().describe('The question text in Hindi.'),
  options: z.array(z.string()).length(4).describe('Exactly four multiple-choice options in Hindi.'),
  correctAnswer: z.string().describe('The correct answer (must match one of the options) in Hindi.'),
  explanation: z.string().describe('A brief explanation of the correct answer in Hindi.'),
  subjectId: z.string().describe('The ID of the subject.'),
});

const GenerateQuestionsInputSchema = z.object({
  subject: z.string().describe('The name of the subject (e.g., General Knowledge, Reasoning).'),
  subjectId: z.string().describe('The internal ID of the subject.'),
  count: z.number().min(1).max(20).default(10).describe('Number of questions to generate.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('The difficulty level of the questions.'),
  seed: z.string().optional().describe('A random string to ensure variation in generation.'),
});

export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;

const GenerateQuestionsOutputSchema = z.object({
  questions: z.array(QuestionSchema),
});

export type GenerateQuestionsOutput = z.infer<typeof GenerateQuestionsOutputSchema>;

export async function generateQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsOutput> {
  // Add a timestamp to the seed to ensure different results every time even if input is same
  const enhancedInput = {
    ...input,
    seed: input.seed || `${Date.now()}-${Math.random().toString(36).substring(7)}`
  };
  return generateQuestionsFlow(enhancedInput);
}

const generateQuestionsPrompt = ai.definePrompt({
  name: 'generateQuestionsPrompt',
  input: { schema: GenerateQuestionsInputSchema },
  output: { schema: GenerateQuestionsOutputSchema },
  prompt: `You are an expert exam paper setter for Indian Government exams like SSC, Railway, and UP Police.
    Your task is to generate {{{count}}} unique multiple-choice questions in Hindi for the subject: {{{subject}}}.
    Difficulty level: {{{difficulty}}}.
    Generation Context (for variety): {{{seed}}}.

    ### Instructions:
    1. Language: All text (questions, options, explanations) MUST be in Hindi.
    2. Format: Each question must have exactly 4 options labeled (but do not include A, B, C, D in the option string itself, just the text).
    3. Relevance: Questions should be suitable for competitive exams in India (SSC CGL, RRB NTPC, UP Police Constable, etc.).
    4. Accuracy: Ensure the correct answer is indeed correct and matches one of the provided options exactly.
    5. Explanations: Provide a clear, concise explanation for each answer in Hindi.
    6. Subject Context: The questions should strictly belong to the {{{subject}}} domain.
    7. Uniqueness: Ensure the questions are varied and not repetitive.

    Return the result as a JSON object matching the requested schema.`,
});

const generateQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuestionsFlow',
    inputSchema: GenerateQuestionsInputSchema,
    outputSchema: GenerateQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await generateQuestionsPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate questions.');
    }
    // Ensure IDs are unique for this specific session
    const questionsWithIds = output.questions.map((q, idx) => ({
      ...q,
      id: `ai-${input.subjectId}-${Date.now()}-${idx}-${Math.random().toString(36).substring(7)}`,
      subjectId: input.subjectId
    }));
    return { questions: questionsWithIds };
  }
);
