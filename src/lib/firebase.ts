import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'mail-sentry-y194f',
  appId: '1:766533978839:web:6ba5b2294da72b7cd57e92',
  storageBucket: 'mail-sentry-y194f.firebasestorage.app',
  apiKey: 'AIzaSyAq_oEjs7mlPQ0Tx01zxwa2zDpbVtJdg9Y',
  authDomain: 'mail-sentry-y194f.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '766533978839',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
