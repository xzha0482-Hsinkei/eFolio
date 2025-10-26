<template>
  <header class="flex items-center justify-between px-4 py-3 border-b">
    <h1 class="text-lg font-semibold">Demo</h1>
    <nav class="flex gap-4" aria-label="Main">
      <RouterLink to="/signin">Sign In</RouterLink>
      <RouterLink to="/register">Register</RouterLink>
      <RouterLink to="/WeatherCheck">Get Weather</RouterLink>
    </nav>
  </header>
</template>

<script setup>
// no script
</script>

<style scoped>
a.router-link-active {
  font-weight: 600;
  text-decoration: underline;
}
</style>
