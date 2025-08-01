'use server';

import {
  analyzeEmailThreatLevel,
  type AnalyzeEmailThreatLevelInput,
  type AnalyzeEmailThreatLevelOutput,
} from '@/ai/flows/analyze-email-threat-level';
import type { AnalyzedEmail } from '@/types';

export async function analyzeSingleEmail(
  emailData: AnalyzeEmailThreatLevelInput
): Promise<AnalyzeEmailThreatLevelOutput> {
  try {
    const analysis: AnalyzeEmailThreatLevelOutput = await analyzeEmailThreatLevel(
      emailData
    );
    return analysis;
  } catch (error) {
    console.error('Failed to analyze email:', error);
    // Fallback for failed analysis
    return {
      threatLevel: 'high' as const,
      reason:
        'This email could not be analyzed due to a technical issue. Please review with caution.',
    };
  }
}
