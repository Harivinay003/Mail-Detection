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
  classification: z
    .enum(['harmful', 'spam', 'safe'])
    .describe('The classification of the email.'),
  overview: z
    .string()
    .describe('A detailed overview of the email analysis, explaining why it was classified as spam, harmful, or safe.'),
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
  prompt: `You are an AI assistant specializing in identifying email threats. Your task is to analyze an email's content, sender, and subject line to determine if it is harmful, spam, or safe.

  Analyze the following email details:
  - **Sender:** {{{sender}}}
  - **Subject:** {{{subject}}}
  - **Body:**
  {{{body}}}

  **Analysis Criteria:**
  - **Harmful:** Look for clear signs of phishing (e.g., requests for credentials, fake login links), malware (e.g., suspicious attachments or links), or social engineering tactics designed to cause immediate harm. The tone is often urgent and alarming.
  - **Spam:** Identify unsolicited commercial emails, promotions, newsletters, or marketing content that is not malicious but is sent in bulk without the user's explicit consent. The content is generally unwanted but not directly harmful.
  - **Safe:** Classify emails that are clearly legitimate, personal, or transactional (e.g., meeting notes, legitimate account notifications, personal correspondence) and pose no threat.

  **Instructions:**
  1.  **Classify the email** as 'harmful', 'spam', or 'safe'.
  2.  **Provide a detailed overview** explaining the reasons for your classification. Be specific about the indicators you found. For example, if it's a phishing attempt, mention the suspicious links or the pressuring language used. If it's spam, point out the unsolicited promotional nature. If it's safe, explain why it appears trustworthy.

  Respond with a JSON object containing the 'classification' and 'overview' fields.`,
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
