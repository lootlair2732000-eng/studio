'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating AI explanations for questions.
 *
 * - explainAnswer - A function that generates an AI explanation for a given question and its correct answer.
 * - AiQuestionExplanationInput - The input type for the explainAnswer function.
 * - AiQuestionExplanationOutput - The return type for the explainAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiQuestionExplanationInputSchema = z.object({
  question: z.string().describe('The question text.'),
  options: z.array(z.string()).describe('An array of multiple-choice options.'),
  correctAnswer: z.string().describe('The correct answer text.'),
  studentAnswer: z
    .string()
    .optional()
    .describe('The student\u0027s chosen answer, if any.'),
});
export type AiQuestionExplanationInput = z.infer<
  typeof AiQuestionExplanationInputSchema
>;

const AiQuestionExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A clear and concise AI-generated explanation for the correct answer in Hindi.'
    ),
});
export type AiQuestionExplanationOutput = z.infer<
  typeof AiQuestionExplanationOutputSchema
>;

export async function explainAnswer(
  input: AiQuestionExplanationInput
): Promise<AiQuestionExplanationOutput> {
  return aiQuestionExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiQuestionExplanationPrompt',
  input: {schema: AiQuestionExplanationInputSchema},
  output: {schema: AiQuestionExplanationOutputSchema},
  prompt: `You are an expert tutor for Indian competitive exams (SSC, Railway, UP Police). 
Your goal is to provide deep, logical, and easy-to-understand explanations for multiple-choice questions.

### Question Context:
Question: {{{question}}}
Options: {{{options}}}
Correct Answer: {{{correctAnswer}}}

{{#if studentAnswer}}
Student's Selected Answer: {{{studentAnswer}}}

### Instructions:
1. Provide the entire explanation in Hindi (हिंदी).
2. Explain exactly why the 'Correct Answer' is right.
3. If the 'Student's Answer' is different from the 'Correct Answer', explain the specific mistake in the student's logic or fact.
4. Keep the tone encouraging and academic.
{{else}}
### Instructions:
1. Provide the entire explanation in Hindi (हिंदी).
2. Explain the logical reasoning or factual basis behind the 'Correct Answer'.
{{/if}}`,
});

const aiQuestionExplanationFlow = ai.defineFlow(
  {
    name: 'aiQuestionExplanationFlow',
    inputSchema: AiQuestionExplanationInputSchema,
    outputSchema: AiQuestionExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) throw new Error("AI could not generate an explanation.");
    return output;
  }
);
