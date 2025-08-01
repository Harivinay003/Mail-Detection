export type Email = {
  id: string;
  from: string;
  subject: string;
  body: string;
};

export type AnalyzedEmail = Email & {
  threatLevel: 'high' | 'medium' | 'low';
  reason: string;
};
