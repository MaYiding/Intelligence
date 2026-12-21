<template>
  <Step2EnvSetup :simulation-id="simulationId" />
</template>

<script setup>
import Step2EnvSetup from '../../components/console/Step2EnvSetup.vue'
defineProps({ simulationId: String })
</script>
