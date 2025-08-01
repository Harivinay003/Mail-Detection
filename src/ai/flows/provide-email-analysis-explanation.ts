// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI agent to provide explanations for email classifications.
 *
 * - provideEmailAnalysisExplanation - A function that provides explanations for email classifications.
 * - ProvideEmailAnalysisExplanationInput - The input type for the provideEmailAnalysisExplanation function.
 * - ProvideEmailAnalysisExplanationOutput - The return type for the provideEmailAnalysisExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideEmailAnalysisExplanationInputSchema = z.object({
  emailContent: z.string().describe('The complete content of the email to be analyzed.'),
  threatLevel: z.enum(['high', 'medium', 'low']).describe('The assessed threat level of the email.'),
  analysisResults: z.string().describe('The detailed analysis results that led to the classification.'),
});
export type ProvideEmailAnalysisExplanationInput = z.infer<typeof ProvideEmailAnalysisExplanationInputSchema>;

const ProvideEmailAnalysisExplanationOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of why the email was classified as potentially harmful.'),
});
export type ProvideEmailAnalysisExplanationOutput = z.infer<typeof ProvideEmailAnalysisExplanationOutputSchema>;

export async function provideEmailAnalysisExplanation(input: ProvideEmailAnalysisExplanationInput): Promise<ProvideEmailAnalysisExplanationOutput> {
  return provideEmailAnalysisExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideEmailAnalysisExplanationPrompt',
  input: {schema: ProvideEmailAnalysisExplanationInputSchema},
  output: {schema: ProvideEmailAnalysisExplanationOutputSchema},
  prompt: `You are an AI assistant that explains email classifications to users.

  Based on the email content, threat level, and analysis results, provide a clear and concise explanation of why the email was classified as potentially harmful.

  Email Content: {{{emailContent}}}
  Threat Level: {{{threatLevel}}}
  Analysis Results: {{{analysisResults}}}

  Explanation:`,
});

const provideEmailAnalysisExplanationFlow = ai.defineFlow(
  {
    name: 'provideEmailAnalysisExplanationFlow',
    inputSchema: ProvideEmailAnalysisExplanationInputSchema,
    outputSchema: ProvideEmailAnalysisExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
