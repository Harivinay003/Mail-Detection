import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-email-threat-level.ts';
import '@/ai/flows/provide-email-analysis-explanation.ts';