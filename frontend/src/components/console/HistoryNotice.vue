<template>
  <aside v-if="simulation?.incomplete_turn_count" role="note" class="history-notice">
    此历史批次有 {{ simulation.incomplete_turn_count }} 条发言可能不完整。这里保留了生成时的内容。
    <RouterLink v-if="simulation.latest_report_id" :to="{
      name: 'Report', params: { reportId: simulation.latest_report_id }
    }">查看同一资料库的最新报告</RouterLink>
    <RouterLink v-else to="/console">返回情报库</RouterLink>
  </aside>
</template>

<script setup>
defineProps({ simulation: Object })
</script>

<style scoped>
.history-notice { background: #fff6df; color: #774616; border: 1px solid #ecd197; border-radius: 6px; padding: 12px 16px;
  line-height: 1.65; font-size: 14px; margin: 10px 0; }
a { color: #205378; text-decoration: underline; }
</style>
