<script setup lang="ts">
defineProps<{
  to?: string
  dark?: boolean
}>()
</script>

<template>
  <router-link v-if="to" :to="to" class="logo" :class="{ dark }">
    mirofish.AI
  </router-link>
  <span v-else class="logo" :class="{ dark }">
    mirofish.AI
  </span>
</template>

<style scoped>
.logo {
  font-family: 'Inconsolata', monospace;
  font-size: 1.5rem;
  font-weight: 700;
  color: #FFF;
  text-decoration: none;
  letter-spacing: -0.5px;
}

.logo.dark {
  color: #000;
}

.logo:hover {
  opacity: 0.8;
}
</style>
