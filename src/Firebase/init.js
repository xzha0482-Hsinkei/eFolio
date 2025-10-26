// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getFirestore } from 'firebase/firestore' // ⬅️ Firestore

const firebaseConfig = {
  apiKey: "AIzaSyAfsnEmG4F8XRVYshdklSBxVo8l7pmJhJ8",
  authDomain: "xinke-84d59.firebaseapp.com",
  projectId: "xinke-84d59",
  storageBucket: "xinke-84d59.firebasestorage.app",
  messagingSenderId: "28522326458",
  appId: "1:28522326458:web:04213d7404db57c8681583",
  measurementId: "G-RH0ZCQKPED"
}

// 只初始化一次，避免 HMR 下 “App '[DEFAULT]' already exists”
const appFirebase = getApps().length ? getApp() : initializeApp(firebaseConfig)

// 可选：Analytics（仅 https/localhost 支持）
isSupported().then(ok => { if (ok) getAnalytics(appFirebase) })

// ✅ 初始化 Firestore（后面组件里可以 getFirestore() 直接拿）
getFirestore(appFirebase)

createApp(App).use(router).mount('#app')

