<!-- src/views/AddBookView.vue -->
<template>
  <section class="max-w-md mx-auto p-6 space-y-4">
    <h1 class="text-2xl font-semibold">Add Book / 新增图书</h1>

    <form @submit.prevent="submit" class="space-y-3">
      <div>
        <label class="block text-sm">ISBN（数字）</label>
        <input
          v-model.trim="isbn"
          required
          inputmode="numeric"
          pattern="\\d+"
          placeholder="例如：9787302423287"
          class="w-full border p-2 rounded"
        />
      </div>

      <div>
        <label class="block text-sm">Name / 书名</label>
        <input
          v-model.trim="name"
          required
          minlength="1"
          placeholder="例如：Database Systems"
          class="w-full border p-2 rounded"
        />
      </div>

      <button type="submit" class="px-4 py-2 border rounded">Add Book</button>
    </form>

    <p v-if="ok" class="text-green-600 text-sm">✅ Added!（已添加）</p>
    <p v-if="errorMsg" class="text-red-600 text-sm">❌ {{ errorMsg }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// ✅ 方案 A：从你封装的 firebase.js 导入 db（推荐）
import { db } from '@/firebase'

// ✅ 方案 B（如果你没有 firebase.js）：
// import { getFirestore } from 'firebase/firestore'
// const db = getFirestore()

import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

const isbn = ref('')
const name = ref('')
const ok = ref(false)
const errorMsg = ref('')

async function submit () {
  ok.value = false
  errorMsg.value = ''

  // 校验 & 转数字（满足“isbn 以数字保存”要求）
  const n = Number(isbn.value)
  if (!Number.isFinite(n)) {
    errorMsg.value = 'ISBN 必须是数字'
    return
  }

  try {
    await addDoc(collection(db, 'books'), {
      isbn: n,             // 数字类型
      name: name.value,    // 字符串
      createdAt: serverTimestamp(),
    })
    ok.value = true
    isbn.value = ''
    name.value = ''
  } catch (e) {
    errorMsg.value = e.code || e.message || String(e)
  }
}
</script>
