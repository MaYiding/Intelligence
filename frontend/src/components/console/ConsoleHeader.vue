<template>
  <header class="app-header">
    <div class="header-left">
      <button class="back-btn" @click="$emit('back')" title="返回项目列表" aria-label="返回项目列表">
        ←
      </button>
      <Logo to="/" dark />
      <span class="mode-label">{{ apiMode === 'live' ? '真实运行' : 'Mock 演示' }}</span>
    </div>

    <div class="header-center">
      <div class="view-switcher">
        <button
          v-for="mode in ['graph', 'split', 'workbench']"
          :key="mode"
          class="switch-btn"
          :class="{ active: viewMode === mode }"
          :aria-pressed="viewMode === mode"
          @click="$emit('update:viewMode', mode)"
        >
          {{ { graph: '图谱', split: '双栏', workbench: '工作台' }[mode] }}
        </button>
      </div>
    </div>

    <div class="header-right">
      <div class="workflow-step">
        <span class="step-num">{{ currentStep }}/5</span>
        <span class="step-name">{{ stepName }}</span>
      </div>
      <div class="step-divider"></div>
      <span class="status-indicator" :class="statusClass">
        <span class="dot"></span>
        {{ statusText }}
      </span>
    </div>
  </header>
</template>

<script setup>
import Logo from '../common/Logo.vue'
import { apiMode } from '@/api'

defineProps({
  currentStep: {
    type: Number,
    required: true
  },
  stepName: {
    type: String,
    required: true
  },
  statusClass: {
    type: String,
    default: 'processing'
  },
  statusText: {
    type: String,
    default: 'Processing'
  },
  viewMode: {
    type: String,
    default: 'split'
  }
})

defineEmits(['back', 'update:viewMode'])
</script>

<style scoped>
.app-header {
  height: 60px;
  border-bottom: 1px solid #EAEAEA;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #FFF;
  z-index: 100;
  position: relative;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mode-label {
  color: #50565d;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.back-btn {
  background: transparent;
  border: 1px solid #E0E0E0;
  color: #666;
  font-size: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 4px;
}

.back-btn:hover {
  background: #F5F5F5;
  border-color: #CCC;
  color: #000;
}

.header-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.view-switcher {
  display: flex;
  background: #F5F5F5;
  padding: 4px;
  border-radius: 6px;
  gap: 4px;
}

.switch-btn {
  border: none;
  background: transparent;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.switch-btn.active {
  background: #FFF;
  color: #000;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.workflow-step {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.step-num {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  color: #999;
}

.step-name {
  font-weight: 700;
  color: #000;
}

.step-divider {
  width: 1px;
  height: 14px;
  background-color: #E0E0E0;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #666;
  font-weight: 500;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #CCC;
}

.status-indicator.processing .dot { background: #FF5722; animation: pulse 1s infinite; }
.status-indicator.completed .dot { background: #4CAF50; }
.status-indicator.error .dot { background: #F44336; }

@keyframes pulse { 50% { opacity: 0.5; } }

.github-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #000;
  color: #FFF;
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  transition: all 0.2s;
}

.github-btn:hover {
  background: #333;
}

.github-icon {
  width: 16px;
  height: 16px;
}

@media (max-width: 720px) {
  .app-header { height:auto; min-height:54px; flex-wrap:wrap; gap:6px; padding:7px 10px; flex-shrink:0; }
  .header-center { position: static; transform: none; order: 3; width: 100%; display: flex; justify-content: center; }
  .header-left, .header-right, .workflow-step, .status-indicator { gap:5px; }
  .header-left :deep(.logo) { font-size:17px; letter-spacing:0; }
  .workflow-step { font-size:12px; }
  .mode-label, .status-indicator { font-size:11px; }
  .back-btn { width:28px; height:28px; }
  .header-right .step-divider, .header-right .github-btn { display: none; }
  .view-switcher { width:100%; padding:3px; }
  .switch-btn { flex:1; padding:5px; }
}
@media (max-width: 470px) {
  .header-right { margin-left:auto; }
  .mode-label { font-size:10px; }
  .step-name { white-space:nowrap; }
}

</style>
