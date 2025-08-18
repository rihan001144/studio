'use client';
import { initializeApp, getApps, getApp } from 'firebase/app';

// This configuration is public and safe to expose on the client-side.
// Security is enforced by Firebase Security Rules.
const firebaseConfig = {
  apiKey: "AIzaSyDPf-Q_fZiV1_X90smfO3ZDB5Atzzf11-I",
  authDomain: "swap-connect-f9257.firebaseapp.com",
  projectId: "swap-connect-f9257",
  storageBucket: "swap-connect-f9257.appspot.com",
  messagingSenderId: "39207223788",
  appId: "1:39207223788:web:421453b7235b6a1215b244"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
