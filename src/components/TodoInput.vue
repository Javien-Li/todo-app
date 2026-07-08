<template>
  <div class="input-box">
    <input
      v-model="text"
      :class="{ submitting }"
      placeholder="Add a task..."
      @keyup.enter="handleAdd"
    />
    <button @click="handleAdd">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-task'])

const text = ref('')
const submitting = ref(false)

function handleAdd() {
  if (!text.value.trim()) return
  emit('add-task', text.value.trim())
  text.value = ''

  // "吸入"动画：文字缩小消失 → 传送到任务列表
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
  }, 200)
}
</script>

<style scoped>
/* ========================================
   输入区域
   ======================================== */
.input-box {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
}

/* 输入框 — 内凹玻璃 */
.input-box input {
  flex: 1;
  height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 0 16px;
  font-size: 15px;
  outline: none;
  color: rgba(255, 255, 255, 0.9);

  /* 内凹感：比容器更深色 */
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  box-shadow:
    inset 0 1px 3px rgba(0, 0, 0, 0.2),
    0 1px 0 rgba(255, 255, 255, 0.05);

  transition: all 0.3s ease;
}

.input-box input::placeholder {
  color: rgba(255, 255, 255, 0.25);
}

/* 提交"吸入"动画 */
.input-box input.submitting {
  transform: scale(0.96);
  opacity: 0.4;
  transition: all 0.12s ease-in;
}

.input-box input:focus {
  border-color: rgba(255, 255, 255, 0.25);
  background: rgba(0, 0, 0, 0.35);
  box-shadow:
    inset 0 1px 3px rgba(0, 0, 0, 0.3),
    0 0 0 3px rgba(168, 140, 255, 0.2),
    0 0 16px rgba(168, 140, 255, 0.1);
}

/* 添加按钮 — 发光玻璃圆形按钮 */
.input-box button {
  width: 46px;
  height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 14px;

  background: linear-gradient(
    135deg,
    rgba(180, 150, 255, 0.3) 0%,
    rgba(130, 100, 240, 0.2) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow:
    0 2px 8px rgba(100, 80, 220, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);

  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.input-box button:hover {
  transform: scale(1.06);
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow:
    0 4px 16px rgba(120, 90, 240, 0.35),
    0 0 24px rgba(160, 130, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.input-box button:active {
  transform: scale(0.95);
  transition: all 0.1s ease;
}
</style>
