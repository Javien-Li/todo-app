<template>
  <div class="list-area">
    <!-- 空状态 -->
    <div v-if="tasks.length === 0" class="empty">
      <div class="empty-icon">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      </div>
      <h3>No tasks yet</h3>
      <p>Add something you want to finish.</p>
    </div>

    <!-- 任务列表 — TransitionGroup 流动动画 -->
    <TransitionGroup v-else name="list" tag="ul" class="task-list">
      <TodoItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="$emit('toggle-task', $event)"
        @delete="$emit('delete-task', $event)"
        @edit="(text) => $emit('edit-task', task.id, text)"
      />
    </TransitionGroup>
  </div>
</template>

<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
})

defineEmits(['toggle-task', 'delete-task', 'edit-task'])
</script>

<style scoped>
.list-area {
  flex: 1;
}

ul.task-list {
  padding: 0;
  margin: 0;
}

/* ========================================
   空状态
   ======================================== */
.empty {
  text-align: center;
  padding: 56px 0 36px;
  animation: fadeIn 0.5s ease;
}

.empty-icon {
  margin-bottom: 16px;
  color: rgba(255, 255, 255, 0.2);
}

.empty h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.4);
}

.empty p {
  margin: 0;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.25);
}

/* ========================================
   TransitionGroup 流动动画

   新任务从 input 方向"掉落"到列表顶部
   旧任务被平滑向下推开
   ======================================== */

/* 入场：从上方掉入 + 弹性微弹跳 */
.list-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 离场：缩小 + 向右滑出 */
.list-leave-active {
  transition: all 0.3s cubic-bezier(0.55, 0, 1, 0.45);
  position: absolute;
}

/* 入场起点：在 input 上方位置，缩小 */
.list-enter-from {
  opacity: 0;
  transform: translateY(-40px) scale(0.85);
}

/* 离场终点 */
.list-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.85);
}

/* move 过渡 — 旧任务被向下推开，filter 自然跟随 */
.list-move {
  transition: transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}
</style>
