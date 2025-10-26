<template>
  <section class="max-w-md mx-auto p-6 space-y-4">
    <h1 class="text-2xl font-semibold">Firebase Sign In / 登录</h1>

    <div class="space-y-2">
      <label class="block text-sm">Email</label>
      <input v-model.trim="email" type="email" class="w-full border p-2 rounded" placeholder="you@example.com" />
    </div>

    <div class="space-y-2">
      <label class="block text-sm">Password / 密码</label>
      <input v-model="password" type="password" class="w-full border p-2 rounded" placeholder="••••••••" />
    </div>

    <div class="flex gap-2">
      <button @click="emailSignIn" class="px-4 py-2 border rounded">Email Sign In</button>
      <button @click="googleSignIn" class="px-4 py-2 border rounded">Google Sign In</button>
      <button v-if="user" @click="logout" class="px-4 py-2 border rounded">Sign Out</button>
    </div>

    <p class="text-sm text-gray-600">
      Status: <span class="font-medium">{{ user ? 'Signed in as ' + (user.email || 'Google User') : 'Signed out' }}</span>
    </p>

    <p v-if="errorMsg" class="text-sm text-red-600">Error: {{ errorMsg }}</p>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
  getAuth, onAuthStateChanged,
  signInWithEmailAndPassword,
  GoogleAuthProvider, signInWithPopup, signOut
} from 'firebase/auth'

const auth = getAuth()

const email = ref('')
const password = ref('')
const user = ref(null)
const errorMsg = ref('')

onMounted(() => {
  onAuthStateChanged(auth, (u) => { user.value = u })
})

async function emailSignIn() {
  errorMsg.value = ''
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
  } catch (e) { errorMsg.value = e.code || e.message || String(e) }
}

async function googleSignIn() {
  errorMsg.value = ''
  try {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  } catch (e) { errorMsg.value = e.code || e.message || String(e) }
}

async function logout() { await signOut(auth) }
</script>
