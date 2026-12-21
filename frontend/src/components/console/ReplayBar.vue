<template>
  <div class="playback">
    <strong>{{ clock.done.value ? '回放完成' : clock.paused.value ? '已暂停' : '回放中' }}</strong>
    <span class="playback-progress">{{ label }}</span>
    <button v-if="!clock.done.value" @click="clock.toggle">{{ clock.paused.value ? '继续回放' : '暂停' }}</button>
    <button v-if="!clock.done.value" @click="clock.faster" title="切换回放速度">{{ clock.speed.value }}×</button>
    <button v-if="!clock.done.value" @click="clock.finish">跳到完成</button>
    <button @click="$emit('restart')">↻ 重播</button>
  </div>
</template>
<script setup>
defineProps({ clock: Object, label: String })
defineEmits(['restart'])
</script>
<style scoped>
.playback { display:flex; align-items:center; gap:7px; flex-wrap:wrap; padding:11px 18px; background:#fff; border-bottom:1px solid #eaeaea; font-size:12px; }
.playback strong { color:#db491a; }
.playback-progress { color:#666; margin-right:auto; }
button { color:#333; background:#fff; border:1px solid #dedede; border-radius:4px; padding:4px 8px; cursor:pointer; font-size:12px; }
button:hover { background:#fafafa; border-color:#888; }
@media(max-width:600px){.playback { padding:8px 10px; gap:4px; } button { padding:4px 6px; } }
</style>
