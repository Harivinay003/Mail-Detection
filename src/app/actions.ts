'use server';

import {
  analyzeEmailThreatLevel,
  type AnalyzeEmailThreatLevelInput,
  type AnalyzeEmailThreatLevelOutput,
} from '@/ai/flows/analyze-email-threat-level';
import { db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

export async function analyzeAndSaveEmail(
  emailData: AnalyzeEmailThreatLevelInput,
  userId: string
): Promise<AnalyzeEmailThreatLevelOutput> {
  try {
    const analysis: AnalyzeEmailThreatLevelOutput =
      await analyzeEmailThreatLevel(emailData);

    // Save the analysis to Firestore
    await addDoc(collection(db, 'users', userId, 'history'), {
      ...emailData,
      ...analysis,
      createdAt: serverTimestamp(),
    });

    return analysis;
  } catch (error) {
    console.error('Failed to analyze and save email:', error);
    // Fallback for failed analysis
    return {
      classification: 'harmful' as const,
      overview:
        'This email could not be analyzed due to a technical issue. Please review with caution.',
    };
  }
}
