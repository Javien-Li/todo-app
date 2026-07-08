<template>
  <div class="filters">
    <button
      v-for="f in filterOptions"
      :key="f.value"
      :class="{ active: currentFilter === f.value }"
      @click="$emit('filter-change', f.value)"
    >
      {{ f.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  currentFilter: {
    type: String,
    default: 'all',
  },
})

defineEmits(['filter-change'])

const filterOptions = [
  { label: '全部', value: 'all' },
  { label: '未完成', value: 'active' },
  { label: '已完成', value: 'completed' },
]
</script>

<style scoped>
/* ========================================
   筛选按钮 — 玻璃药丸
   margin-top 配合 TransitionGroup 平滑流动
   ======================================== */
.filters {
  margin-top: 24px;
  display: flex;
  justify-content: center;
  gap: 8px;
  transition: margin-top 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.filters button {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.filters button:hover {
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.75);
  border-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-1px);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.filters button.active {
  background: linear-gradient(
    135deg,
    rgba(180, 150, 255, 0.25) 0%,
    rgba(140, 110, 240, 0.2) 100%
  );
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-color: rgba(180, 150, 255, 0.35);
  color: rgba(255, 255, 255, 0.95);
  box-shadow:
    0 2px 12px rgba(130, 100, 220, 0.2),
    0 0 20px rgba(160, 130, 255, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  font-weight: 600;
}
</style>
