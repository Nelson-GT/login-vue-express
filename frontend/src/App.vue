<script setup>
import { ref } from 'vue'

const verContraseña = ref(false)
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen">
    <main class="w-full">
      <RouterView></RouterView>
    </main>
  </div>
</template>

<style scoped>
</style>
