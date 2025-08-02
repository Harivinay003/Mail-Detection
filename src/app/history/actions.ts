'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import type { AnalyzedEmail } from '@/types';

export async function getHistory(userId: string): Promise<AnalyzedEmail[]> {
  try {
    const historyCollection = collection(db, `users/${userId}/history`);
    const q = query(historyCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const history: AnalyzedEmail[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      history.push({
        id: doc.id,
        from: data.sender,
        subject: data.subject,
        body: data.body,
        classification: data.classification,
        overview: data.overview,
        // Firebase timestamps need to be converted to be serializable
        createdAt: data.createdAt.toDate().toISOString(),
      });
    });
    return history;
  } catch (error) {
    console.error('Error fetching history:', error);
    return [];
  }
}
