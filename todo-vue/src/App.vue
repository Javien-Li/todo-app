<template>
  <div class="glass-panel">
    <div class="container">
      <div class="header">
        <h2>My Tasks</h2>
        <p>Manage your daily tasks</p>
      </div>

      <TodoInput @add-task="addTask" />

      <TodoList
        :tasks="filteredTasks"
        @toggle-task="toggleTask"
        @delete-task="deleteTask"
        @edit-task="editTask"
      />

      <TodoFilter
        :current-filter="currentFilter"
        @filter-change="currentFilter = $event"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoFilter from './components/TodoFilter.vue'

// =================
// 数据
// =================

const tasks = ref(
  JSON.parse(localStorage.getItem('tasks')) || []
)

const currentFilter = ref('all')

// =================
// 保存数据
// =================

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

// =================
// 添加
// =================

function addTask(text) {
  tasks.value.unshift({
    id: Date.now(),
    text,
    done: false,
  })
  saveTasks()
}

// =================
// 删除
// =================

function deleteTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id)
  saveTasks()
}

// =================
// 完成
// =================

function toggleTask(id) {
  tasks.value = tasks.value.map(task => {
    if (task.id === id) {
      return { ...task, done: !task.done }
    }
    return task
  })
  saveTasks()
}

// =================
// 编辑
// =================

function editTask(id, text) {
  tasks.value = tasks.value.map(task => {
    if (task.id === id) {
      return { ...task, text }
    }
    return task
  })
  saveTasks()
}

// =================
// 筛选
// =================

const filteredTasks = computed(() => {
  if (currentFilter.value === 'active') {
    return tasks.value.filter(task => !task.done)
  }
  if (currentFilter.value === 'completed') {
    return tasks.value.filter(task => task.done)
  }
  return tasks.value
})
</script>

<style scoped>
/* ========================================
   Outer wrapper — 渐变边框光晕
   使用 padding 为渐变边框留空间
   ======================================== */
.glass-panel {
  width: 420px;
  margin: 50px auto;
  padding: 1.5px; /* 渐变边框的厚度 */
  border-radius: 34px;
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.35) 0%,
    rgba(255, 255, 255, 0.1) 25%,
    rgba(255, 255, 255, 0.05) 50%,
    rgba(255, 255, 255, 0.15) 75%,
    rgba(255, 255, 255, 0.3) 100%
  );
  box-shadow:
    0 24px 64px rgba(0, 0, 0, 0.3),
    0 8px 16px rgba(0, 0, 0, 0.15),
    0 0 0 0.5px rgba(255, 255, 255, 0.08);
  position: relative;
}

.glass-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  /* 顶部高光 — 模拟光源照射 */
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.18) 0%,
    transparent 40%
  );
  pointer-events: none;
  z-index: 1;
}

/* ========================================
   Container — 液态玻璃主体
   ======================================== */
.container {
  position: relative;
  z-index: 0;

  display: flex;
  flex-direction: column;

  min-height: 500px;
  padding: 32px 28px;

  /* 多层背景叠加：深色底层 + 半透白 + 微渐变 */
  background:
    linear-gradient(
      170deg,
      rgba(255, 255, 255, 0.09) 0%,
      rgba(255, 255, 255, 0.04) 40%,
      rgba(255, 255, 255, 0.07) 100%
    ),
    rgba(30, 28, 44, 0.55);

  /* 液态玻璃核心 */
  backdrop-filter: blur(50px) saturate(220%);
  -webkit-backdrop-filter: blur(50px) saturate(220%);

  border-radius: 32px;

  /* 内发光：顶部亮边 + 底部暗边 → 立体感 */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    inset 0 -1px 0 rgba(0, 0, 0, 0.15),
    inset 0px 1px 2px rgba(255, 255, 255, 0.06);
}

/* ========================================
   Header
   ======================================== */
.header {
  margin-bottom: 28px;
}

.header h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.5px;
}

.header p {
  margin-top: 6px;
  color: rgba(255, 255, 255, 0.45);
  font-size: 14px;
  font-weight: 400;
}
</style>
