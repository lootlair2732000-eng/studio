
'use server';
/**
 * @fileOverview A robust Genkit flow for generating unique multiple-choice questions in Hindi.
 * Optimized for Indian Government exams (SSC, Railway, UP Police).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionSchema = z.object({
  id: z.string().describe('A unique identifier for the question.'),
  questionText: z.string().describe('The question text in Hindi.'),
  options: z.array(z.string()).length(4).describe('Exactly four multiple-choice options in Hindi.'),
  correctAnswer: z.string().describe('The correct answer (must match one of the options exactly) in Hindi.'),
  explanation: z.string().describe('A brief explanation of the correct answer in Hindi.'),
  subjectId: z.string().describe('The ID of the subject.'),
});

const GenerateQuestionsInputSchema = z.object({
  subject: z.string().describe('The name of the subject (e.g., General Knowledge, Reasoning).'),
  subjectId: z.string().describe('The internal ID of the subject.'),
  count: z.number().min(1).max(30).default(20).describe('Number of questions to generate.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('The difficulty level.'),
  seed: z.string().optional().describe('A random string for variation.'),
});

export type GenerateQuestionsInput = z.infer<typeof GenerateQuestionsInputSchema>;

const GenerateQuestionsOutputSchema = z.object({
  questions: z.array(QuestionSchema),
});

export type GenerateQuestionsOutput = z.infer<typeof GenerateQuestionsOutputSchema>;

export async function generateQuestions(input: GenerateQuestionsInput): Promise<GenerateQuestionsOutput> {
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
  prompt: `You are an expert exam paper setter for Indian Government exams (SSC, Railway, UP Police).
    Your task is to generate {{{count}}} unique multiple-choice questions in Hindi for the subject: {{{subject}}}.
    
    Difficulty: {{{difficulty}}}.
    Variation Context: {{{seed}}}.

    ### Instructions:
    1. Language: All content (questions, options, explanations) MUST be in Hindi.
    2. Format: Exactly 4 options per question.
    3. Exam Type: Questions must be highly relevant to SSC CGL, RRB NTPC, or UP Police Constable exams.
    4. Quality: Avoid generic questions. Focus on specific facts, logical patterns, or historical events commonly tested.
    5. Options: Do not include labels like 'A)', 'B)' inside the option text strings.
    6. Accuracy: The 'correctAnswer' must be one of the 4 options exactly.
    7. Explanations: Provide the logical reasoning or fact behind the answer in Hindi.
    8. Diversity: Ensure every question in this batch covers a different sub-topic within {{{subject}}}.

    Return as a JSON object matching the output schema.`,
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
    
    // Map with stable temporary IDs
    const questionsWithIds = output.questions.map((q, idx) => ({
      ...q,
      id: `ai-${input.subjectId}-${Date.now()}-${idx}`,
      subjectId: input.subjectId
    }));
    
    return { questions: questionsWithIds };
  }
);
