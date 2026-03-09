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
      'A clear and concise AI-generated explanation for the correct answer.'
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
  prompt: `You are an expert tutor for students preparing for government jobs in India. Your goal is to provide clear and concise explanations for multiple-choice questions.

Here is a question:
Question: {{{question}}}
Options: {{{options}}}
Correct Answer: {{{correctAnswer}}}

{{#if studentAnswer}}
Student's Answer: {{{studentAnswer}}}

Based on the above, provide a detailed explanation for why the 'Correct Answer' is correct. If the 'Student\'s Answer' was provided and is different from the 'Correct Answer', also explain why the 'Student\'s Answer' is incorrect. Your explanation should help the student understand the reasoning behind the correct answer and learn from their mistakes.
{{else}}
Provide a detailed explanation for why the 'Correct Answer' is correct. Your explanation should help the student understand the reasoning behind the correct answer.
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
    return output!;
  }
);
