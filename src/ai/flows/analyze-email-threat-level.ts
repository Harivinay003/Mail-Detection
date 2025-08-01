'use server';

/**
 * @fileOverview Analyzes emails for potential threats and assigns a threat level.
 *
 * - analyzeEmailThreatLevel - A function that analyzes the email and determines the threat level.
 * - AnalyzeEmailThreatLevelInput - The input type for the analyzeEmailThreatLevel function.
 * - AnalyzeEmailThreatLevelOutput - The return type for the analyzeEmailThreatLevel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEmailThreatLevelInputSchema = z.object({
  sender: z.string().describe('The email sender address.'),
  subject: z.string().describe('The email subject line.'),
  body: z.string().describe('The email body content.'),
});
export type AnalyzeEmailThreatLevelInput = z.infer<
  typeof AnalyzeEmailThreatLevelInputSchema
>;

const AnalyzeEmailThreatLevelOutputSchema = z.object({
  threatLevel: z
    .enum(['high', 'medium', 'low'])
    .describe('The assessed threat level of the email.'),
  reason: z
    .string()
    .describe('The reasoning behind the assigned threat level.'),
});
export type AnalyzeEmailThreatLevelOutput = z.infer<
  typeof AnalyzeEmailThreatLevelOutputSchema
>;

export async function analyzeEmailThreatLevel(
  input: AnalyzeEmailThreatLevelInput
): Promise<AnalyzeEmailThreatLevelOutput> {
  return analyzeEmailThreatLevelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEmailThreatLevelPrompt',
  input: {schema: AnalyzeEmailThreatLevelInputSchema},
  output: {schema: AnalyzeEmailThreatLevelOutputSchema},
  prompt: `You are an AI assistant specializing in identifying email threats.

  Analyze the email content, sender, and subject line to determine the threat level.
  Consider factors such as phishing indicators, unusual sender patterns, and malicious content.

  Email Sender: {{{sender}}}
  Email Subject: {{{subject}}}
  Email Body: {{{body}}}

  Based on your analysis, classify the email as high, medium, or low threat and provide a brief explanation for your assessment.
  Respond with JSON:
  `,
});

const analyzeEmailThreatLevelFlow = ai.defineFlow(
  {
    name: 'analyzeEmailThreatLevelFlow',
    inputSchema: AnalyzeEmailThreatLevelInputSchema,
    outputSchema: AnalyzeEmailThreatLevelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
