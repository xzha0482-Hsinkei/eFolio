<template>
  <div style="padding:12px;border:1px solid #ddd;border-radius:8px">
    <strong>Child:</strong> {{ item.name }} <!-- 需要传入 item -->
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true, // ❗ 必填
  }
})
</script>
