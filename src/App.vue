<!-- src/App.vue -->
<template>
  <BHeader />
  <main class="p-4">
    <RouterView />
  </main>
</template>

<script setup>
import BHeader from '@/components/BHeader.vue'
// 其它需要的 import 也放在这里统一维护
</script>

<style scoped>
main { max-width: 960px; margin: 0 auto; }
</style>
