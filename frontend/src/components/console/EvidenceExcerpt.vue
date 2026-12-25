<template>
  <strong class="source-title">{{ evidence.title }}</strong>
  <span class="source-meta">{{ evidence.source }}　{{ evidence.published_at?.slice(0, 10) }}</span>
  <p class="source-text">{{ evidence.quote }}</p>
  <a v-if="/^https?:\/\//i.test(evidence.url || '')" :href="evidence.url" target="_blank"
    rel="noopener noreferrer">打开原始报道 ↗</a>
</template>

<script setup>
defineProps({ evidence:{ type:Object, required:true } })
</script>

<style scoped>
.source-title { font-size:13px; color:#1e2c35; line-height:1.6; overflow-wrap:anywhere }
.source-meta { display:block; margin-top:4px; font-size:12px; color:#647488 }
.source-text { margin:8px 0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.75; font-size:13px }
a { color:#205378; text-decoration:underline; text-underline-offset:3px; font-size:13px }
</style>
