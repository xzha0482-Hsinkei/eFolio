<template>
  <section class="max-w-md mx-auto p-6 space-y-4">
    <h1 class="text-2xl font-semibold">Firebase Register / 注册</h1>

    <div class="space-y-2">
      <label class="block text-sm">Email</label>
      <input v-model.trim="email" type="email" class="w-full border p-2 rounded" placeholder="you@example.com" />
    </div>

    <div class="space-y-2">
      <label class="block text-sm">Password / 密码（≥6位）</label>
      <input v-model="password" type="password" class="w-full border p-2 rounded" placeholder="••••••••" />
    </div>

    <div class="flex gap-2">
      <button @click="register" class="px-4 py-2 border rounded">Create Account</button>
    </div>

    <p v-if="ok" class="text-sm text-green-600">Registered! You can sign in now.</p>
    <p v-if="errorMsg" class="text-sm text-red-600">Error: {{ errorMsg }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'

const auth = getAuth()
const email = ref('')
const password = ref('')
const ok = ref(false)
const errorMsg = ref('')

async function register() {
  ok.value = false
  errorMsg.value = ''
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    ok.value = true
  } catch (e) {
    errorMsg.value = e.code || e.message || String(e)
  }
}
</script>
