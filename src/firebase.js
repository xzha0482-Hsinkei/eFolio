// src/firebase.js
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
// （可选）analytics 按需引入

const firebaseConfig = {
  apiKey: "AIzaSyAfsnEmG4F8XRVYshdklSBxVo8l7pmJhJ8",
  authDomain: "xinke-84d59.firebaseapp.com",
  projectId: "xinke-84d59",
  storageBucket: "xinke-84d59.firebasestorage.app",
  messagingSenderId: "28522326458",
  appId: "1:28522326458:web:04213d7404db57c8681583",
  measurementId: "G-RH0ZCQKPED"
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const db = getFirestore(app)
