// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: 'mail-sentry-y194f',
  appId: '1:766533978839:web:6ba5b2294da72b7cd57e92',
  storageBucket: 'mail-sentry-y194f.firebasestorage.app',
  apiKey: 'AIzaSyAq_oEjs7mlPQ0Tx01zxwa2zDpbVtJdg9Y',
  authDomain: 'mail-sentry-y194f.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '766533978839',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
