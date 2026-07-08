<template>
  <div class="list-area">
    <!-- 任务列表 — 始终渲染，TransitionGroup 处理所有动画 -->
    <TransitionGroup name="list" tag="ul" class="task-list">
      <TodoItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="$emit('toggle-task', $event)"
        @delete="$emit('delete-task', $event)"
        @edit="(text) => $emit('edit-task', task.id, text)"
      />
    </TransitionGroup>

    <!-- 空状态 — 绝对定位覆盖，带淡入淡出 -->
    <Transition name="empty">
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
    </Transition>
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
  position: relative;
}

ul.task-list {
  padding: 0;
  margin: 0;
}

/* ========================================
   空状态 — 独立淡入淡出
   ======================================== */
.empty {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  text-align: center;
  padding: 56px 0 36px;
  pointer-events: none;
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

/* 空状态过渡 */
.empty-enter-active {
  transition: all 0.4s ease 0.15s;
}
.empty-leave-active {
  transition: all 0.25s ease;
}
.empty-enter-from,
.empty-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

/* ========================================
   TransitionGroup 动画

   入场：从 input 方向"掉落"到列表顶部
   离场：缩小 + 淡出 + 向右消散 → 剩余任务平滑填补
   ======================================== */

/* 入场 */
.list-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-40px) scale(0.85);
}

/* 离场：先缩小淡出，再让位 */
.list-leave-active {
  transition: all 0.35s cubic-bezier(0.55, 0, 1, 0.45);
  position: absolute;
  left: 0;
  right: 0;
}

.list-leave-to {
  opacity: 0;
  transform: translateX(32px) scale(0.8);
}

/* move — 剩余元素平滑填补空缺 */
.list-move {
  transition: transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1);
}
</style>
