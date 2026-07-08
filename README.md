# Todo App — Vue 3

一个具有毛玻璃质感的任务管理应用。

![screenshot](image.png)

## 技术栈

- Vue 3 (Composition API, `<script setup>`)
- Vite

## 功能

- 添加/删除/编辑任务
- 完成状态切换（圆形 checkbox + 勾选动画）
- 行内编辑（点击文字直接修改）
- 全部 / 未完成 / 已完成筛选
- localStorage 持久化，刷新不丢失
- 添加任务流动动画（从 input "吸入" → 卡片"掉落"到列表顶部）

## 组件结构

```
App.vue (状态管理: tasks, filter, localStorage)
  ├── TodoInput.vue     → 输入框 + 添加按钮
  ├── TodoList.vue      → 任务列表 + 空状态
  │     └── TodoItem.vue → 单条任务（checkbox + 行内编辑 + 删除）
  └── TodoFilter.vue    → 筛选按钮
```

数据流：父 → 子 props，子 → 父 emit。

## 启动

```bash
npm install
npm run dev
```
