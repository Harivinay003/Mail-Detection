'use server';

import {
  analyzeEmailThreatLevel,
  type AnalyzeEmailThreatLevelOutput,
} from '@/ai/flows/analyze-email-threat-level';
import type { AnalyzedEmail, Email } from '@/types';
import { mails } from '@/lib/data';

export async function getAnalyzedEmails(): Promise<AnalyzedEmail[]> {
  const analyzedMails = await Promise.all(
    mails.map(async (mail) => {
      try {
        const analysis: AnalyzeEmailThreatLevelOutput = await analyzeEmailThreatLevel({
          sender: mail.from,
          subject: mail.subject,
          body: mail.body,
        });
        return { ...mail, ...analysis };
      } catch (error) {
        console.error('Failed to analyze email:', mail.id, error);
        // Fallback for failed analysis
        return {
          ...mail,
          threatLevel: 'low' as const,
          reason: 'This email could not be analyzed due to a technical issue. Please review with caution.',
        };
      }
    })
  );
  return analyzedMails;
}
