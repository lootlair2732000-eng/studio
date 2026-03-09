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
    .describe('A general summary of the student\'s performance in the test.'),
  weakAreas: z
    .array(z.string())
    .describe(
      'An array of specific weak subject areas or topics identified from the test results.'
    ),
  suggestions: z
    .array(z.string())
    .describe(
      'An array of actionable suggestions or related concepts the student should focus on to improve.'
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
  prompt: `You are an expert AI performance analyst for students preparing for government jobs in India.
Your task is to analyze a student's mock test results, identify their weak areas, and provide constructive suggestions for improvement.

### Student Performance Data
Subject: {{{subject}}}
Score: {{{score}}} / {{{totalQuestions}}}

### Questions and Answers:
{{#each questions}}
  Question: {{{questionText}}}
  Options: {{#each options}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Correct Answer: {{{correctAnswer}}}
  Student Answer: {{{studentAnswer}}}
  Result: {{#if isCorrect}}Correct{{else}}Incorrect{{/if}}

{{/each}}

### Instructions:
1.  **Overall Feedback:** Provide a concise overall summary of the student's performance.
2.  **Weak Areas:** Based on the incorrect answers, identify specific subject areas, topics, or concepts where the student performed poorly. Be as precise as possible.
3.  **Suggestions for Improvement:** Offer high-level, actionable advice or recommend specific topics/concepts the student should review to strengthen their weak areas.

Your output MUST be a JSON object matching the following schema:`,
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
