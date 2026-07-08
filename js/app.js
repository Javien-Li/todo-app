console.log("JS连接成功")
// =====================
// 1. 数据
// =====================
let tasks = JSON.parse(localStorage.getItem("tasks")) || []
let currentFilter = "all"

// =====================
// 2. 获取DOM
// =====================
const input = document.getElementById("todoInput")
const btn = document.getElementById("addBtn")
const list = document.getElementById("todoList")
const emptyState = document.getElementById("emptyState")
const allBtn = document.getElementById("allBtn")
const activeBtn = document.getElementById("activeBtn")
const completedBtn = document.getElementById("completedBtn")

// =====================
// 3. 添加任务
// =====================
function addTask() {
    const text = input.value.trim()

    if (!text) return

    const task = {
        id: Date.now(),
        text: text,
        done: false
    }

    tasks.push(task)
    input.value = ""
    saveTasks()

    render()
}
// 删除任务
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id)
    saveTasks()
    render()
}
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, done: !task.done }
        }
        return task
    })
    saveTasks()
    render()
}
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    )
}
function editTask(id) {

    const newText = prompt("修改任务")

    if (!newText) return

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                text: newText
            }
        }

        return task
    })

    saveTasks()
    render()
}

// =====================
// 4. 渲染页面
// =====================
function render() {
    list.innerHTML = ""

    let showTasks = tasks
    if (currentFilter === "active") {
        showTasks = tasks.filter(task => !task.done)
    }

    if (currentFilter === "completed") {
        showTasks = tasks.filter(task => task.done)
    }
    // 空页面的渲染DOM
    if (showTasks.length === 0) {

        emptyState.style.display = "block"

    } else {

        emptyState.style.display = "none"

    }

    showTasks.forEach(task => {
        const li = document.createElement("li")
        li.className = "task-item"

        const actions = document.createElement("div")
        actions.className = "task-actions"

        // 创建任务文本 span
        const span = document.createElement("span")
        span.textContent = task.text
        span.style.cursor = "pointer"
        if (task.done) {
            span.style.textDecoration = "line-through"
            span.style.color = "#999"
        }
        span.addEventListener("click", function () {
            toggleTask(task.id)
        })

        // 创建删除按钮
        const delBtn = document.createElement("button")
        delBtn.textContent = "删除"
        delBtn.addEventListener("click", function () {
            deleteTask(task.id)
        })
        const editBtn = document.createElement("button")
        editBtn.textContent = "编辑"

        editBtn.addEventListener("click", function () {
            editTask(task.id)
        })


        actions.appendChild(editBtn)
        actions.appendChild(delBtn)

        li.appendChild(span)
        li.appendChild(actions)
        list.appendChild(li)
    })
}

// =====================
// 5. 绑定事件
// =====================
btn.addEventListener("click", addTask)

allBtn.addEventListener("click", function () {
    currentFilter = "all"
    render()
})


activeBtn.addEventListener("click", function () {
    currentFilter = "active"
    render()
})


completedBtn.addEventListener("click", function () {
    currentFilter = "completed"
    render()
})


