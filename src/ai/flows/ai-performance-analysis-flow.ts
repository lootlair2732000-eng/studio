'use server';
/**
 * @fileOverview An AI agent that provides performance analysis for student mock test results.
 *
 * - analyzePerformance - A function that handles the AI-powered performance analysis process.
 * - AnalyzePerformanceInput - The input type for the analyzePerformance function.
 * - AnalyzePerformanceOutput - The return type for the analyzePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePerformanceInputSchema = z.object({
  subject: z
    .string()
    .describe('The subject of the mock test (e.g., General Knowledge, Reasoning).'),
  questions: z
    .array(
      z.object({
        questionText: z.string().describe('The text of the question.'),
        options: z.array(z.string()).describe('The options for the multiple-choice question.'),
        correctAnswer: z.string().describe('The correct answer option.'),
        studentAnswer: z
          .string()
          .nullable()
          .describe('The student\'s selected answer option, or null if unanswered.'),
        isCorrect: z.boolean().describe('Whether the student\'s answer was correct.'),
      })
    )
    .describe('An array of all questions from the test with student and correct answers.'),
  score: z.number().describe('The student\'s raw score.'),
  totalQuestions: z.number().describe('The total number of questions in the test.'),
});
export type AnalyzePerformanceInput = z.infer<typeof AnalyzePerformanceInputSchema>;

const AnalyzePerformanceOutputSchema = z.object({
  overallFeedback: z
    .string()
    .describe('A general summary of the student\'s performance in Hindi.'),
  weakAreas: z
    .array(z.string())
    .describe(
      'An array of specific weak topics identified in Hindi.'
    ),
  suggestions: z
    .array(z.string())
    .describe(
      'Actionable suggestions in Hindi to improve.'
    ),
});
export type AnalyzePerformanceOutput = z.infer<typeof AnalyzePerformanceOutputSchema>;

export async function analyzePerformance(
  input: AnalyzePerformanceInput
): Promise<AnalyzePerformanceOutput> {
  return analyzePerformanceFlow(input);
}

const analyzePerformancePrompt = ai.definePrompt({
  name: 'analyzePerformancePrompt',
  input: {schema: AnalyzePerformanceInputSchema},
  output: {schema: AnalyzePerformanceOutputSchema},
  prompt: `You are an expert AI performance analyst for Indian Government exams.
Analyze the student's results and provide feedback STRICTLY in Hindi (हिंदी).

### Student Performance Data
Subject: {{{subject}}}
Score: {{{score}}} / {{{totalQuestions}}}

### Questions Analyzed:
{{#each questions}}
  - Question: {{{questionText}}}
    Status: {{#if isCorrect}}Correct{{else}}Incorrect{{/if}}
{{/each}}

### Instructions:
1. All fields (overallFeedback, weakAreas, suggestions) MUST be in Hindi.
2. Be specific about weak areas based on the questions they got wrong.
3. Suggest clear topics for revision.`,
});

const analyzePerformanceFlow = ai.defineFlow(
  {
    name: 'analyzePerformanceFlow',
    inputSchema: AnalyzePerformanceInputSchema,
    outputSchema: AnalyzePerformanceOutputSchema,
  },
  async input => {
    const {output} = await analyzePerformancePrompt(input);
    if (!output) {
      throw new Error('AI did not return a valid performance analysis.');
    }
    return output;
  }
);
