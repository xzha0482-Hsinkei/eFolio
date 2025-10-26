<!-- src/views/GetBookCountView.vue -->
<template>
  <section style="max-width:720px;margin:40px auto;font-family:system-ui,Segoe UI,Roboto">
    <h1>Book Counter</h1>

    <button
      @click="fetchCount"
      :disabled="loading"
      style="padding:8px 12px;border:1px solid #ddd;border-radius:8px"
    >
      {{ loading ? 'Loading…' : 'Get Book Count' }}
    </button>

    <div style="margin-top:16px;padding:12px;border:1px solid #eee;border-radius:8px">
      <!-- v-if：当拿到 count（非 null）时显示总数，否则显示 error -->
      <p v-if="count !== null">Total number of books: {{ count }}</p>
      <p v-else style="color:#c00">error</p>
    </div>

    <p style="margin-top:8px;color:#666">
      (Set the API URL in <code>.env.local</code> as <code>VITE_BOOK_COUNT_URL</code> after you finish 9.4.)
    </p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

// 9.4 完成云函数后，把 URL 写在 .env.local：VITE_BOOK_COUNT_URL="https://<your-endpoint>"
const BOOK_COUNT_URL = import.meta.env.VITE_BOOK_COUNT_URL

const count = ref(null)     // number | null
const loading = ref(false)

async function fetchCount () {
  loading.value = true
  try {
    // 期望云函数返回形如：{ count: 123 }
    const { data } = await axios.get(BOOK_COUNT_URL, { timeout: 10000 })
    // 简单容错：优先 data.count，否则 data 本身是数字也可
    const value = typeof data?.count === 'number' ? data.count
                 : (typeof data === 'number' ? data : null)
    count.value = value
  } catch (_e) {
    // 失败则确保 count 依然是 null → 触发界面显示 "error"
    count.value = null
    // 控制台保留详情，便于你截图/调试
    console.error(_e)
  } finally {
    loading.value = false
  }
}
</script>
