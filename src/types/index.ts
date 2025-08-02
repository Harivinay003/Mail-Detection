export type Email = {
  id: string;
  from: string;
  subject: string;
  body: string;
};

export type AnalyzedEmail = Email & {
  classification: 'harmful' | 'spam' | 'safe';
  overview: string;
  createdAt?: string;
};
