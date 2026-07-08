<template>
  <li class="task-item" :class="{ done: task.done }">
    <!-- Notion 风格圆形 checkbox -->
    <button
      class="checkbox"
      :class="{ checked: task.done }"
      @click="$emit('toggle', task.id)"
      :aria-label="task.done ? 'Mark undone' : 'Mark done'"
    >
      <svg
        v-if="task.done"
        class="check-icon"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </button>

    <!-- 任务文字 / 行内编辑 -->
    <div class="text-area" @click="startEdit">
      <span v-if="!editing" class="task-text">
        {{ task.text }}
      </span>
      <input
        v-else
        ref="editInput"
        v-model="editText"
        class="edit-input"
        @keyup.enter="saveEdit"
        @keyup.escape="cancelEdit"
        @blur="saveEdit"
      />
    </div>

    <!-- 垃圾桶删除按钮 -->
    <button
      class="btn-delete"
      @click="$emit('delete', task.id)"
      aria-label="Delete task"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
      </svg>
    </button>
  </li>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle', 'delete', 'edit'])

// =================
// 行内编辑
// =================
const editing = ref(false)
const editText = ref('')
const editInput = ref(null)

function startEdit() {
  if (editing.value) return
  editText.value = props.task.text
  editing.value = true
  nextTick(() => {
    editInput.value?.focus()
    editInput.value?.select()
  })
}

function saveEdit() {
  if (!editing.value) return
  editing.value = false
  const trimmed = editText.value.trim()
  if (trimmed && trimmed !== props.task.text) {
    emit('edit', trimmed)
  }
}

function cancelEdit() {
  editing.value = false
  editText.value = ''
}
</script>

<style scoped>
/* ========================================
   任务卡片
   ======================================== */
.task-item {
  list-style: none;
  padding: 12px 14px;
  margin-bottom: 10px;

  display: flex;
  align-items: center;
  gap: 12px;

  /* 玻璃卡片 */
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;

  box-shadow:
    0 1px 4px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);

  transition: all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
  position: relative;
  overflow: hidden;
}

/* 顶部微光条 */
.task-item::after {
  content: '';
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.15) 50%,
    transparent 100%
  );
  pointer-events: none;
}

.task-item:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.14);
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.08) 100%
  );
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* 完成态：整体降低透明度 */
.task-item.done {
  opacity: 0.55;
}

.task-item.done:hover {
  opacity: 0.75;
}

/* ========================================
   Notion 风格圆形 Checkbox
   ======================================== */
.checkbox {
  width: 22px;
  height: 22px;
  flex-shrink: 0;

  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  position: relative;
  z-index: 1;
}

.checkbox:hover {
  border-color: rgba(255, 255, 255, 0.55);
  box-shadow: 0 0 8px rgba(160, 140, 255, 0.2);
}

.checkbox.checked {
  border-color: rgba(160, 140, 255, 0.5);
  background: linear-gradient(
    135deg,
    rgba(160, 140, 255, 0.35) 0%,
    rgba(120, 100, 230, 0.25) 100%
  );
  box-shadow:
    0 0 8px rgba(140, 120, 240, 0.2),
    inset 0 0 4px rgba(180, 160, 255, 0.15);
}

.check-icon {
  color: rgba(255, 255, 255, 0.9);
  animation: popIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes popIn {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* ========================================
   文字区域 + 行内编辑
   ======================================== */
.text-area {
  flex: 1;
  min-width: 0;
  position: relative;
  z-index: 1;
}

.task-text {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
  cursor: text;
  user-select: none;
  display: block;
  padding: 2px 0;
  transition: color 0.3s ease;
}

.task-item.done .task-text {
  text-decoration: line-through;
  color: rgba(255, 255, 255, 0.35);
}

.edit-input {
  width: 100%;
  height: 28px;
  border: none;
  border-bottom: 2px solid rgba(160, 140, 255, 0.5);
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  padding: 0 8px;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
  outline: none;
  font-family: inherit;

  box-shadow: 0 0 8px rgba(140, 120, 240, 0.15);
  transition: border-color 0.2s ease;
}

.edit-input:focus {
  border-bottom-color: rgba(180, 160, 255, 0.7);
}

/* ========================================
   删除按钮 — 垃圾桶图标
   ======================================== */
.btn-delete {
  width: 32px;
  height: 32px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.25);
  cursor: pointer;

  transition: all 0.25s ease;
  position: relative;
  z-index: 1;
}

.btn-delete:hover {
  color: rgba(255, 100, 100, 0.85);
  background: rgba(255, 80, 80, 0.12);
  border-color: rgba(255, 80, 80, 0.2);
  box-shadow: 0 0 12px rgba(255, 60, 60, 0.15);
}
</style>
