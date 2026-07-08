# Todo App

一个基于原生 JavaScript 开发的任务管理应用。

## 技术栈

- HTML5
- CSS3
- JavaScript
- LocalStorage


## 功能

- 添加任务
- 删除任务
- 编辑任务
- 完成/取消完成
- 任务筛选
- 数据持久化
- 空状态展示
- 页面交互动画


## 项目结构
Todo-App  
├── index.html  
├── css  
│ └── style.css  
└── js  
└── app.js  


## 核心实现

### 数据管理

使用数组保存任务：

```javascript
tasks=[
 {
  id,
  text,
  done
 }
]
```
