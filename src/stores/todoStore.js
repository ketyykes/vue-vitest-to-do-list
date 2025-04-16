import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', () => {
  // 狀態
  const todos = ref([])
  const filter = ref('all')

  // 計算屬性 (getters)
  const filteredTodos = computed(() => {
    if (filter.value === 'completed') {
      return todos.value.filter((todo) => todo.completed)
    } else if (filter.value === 'active') {
      return todos.value.filter((todo) => !todo.completed)
    }
    return todos.value
  })

  const counts = computed(() => ({
    total: todos.value.length,
    completed: todos.value.filter((todo) => todo.completed).length,
    active: todos.value.filter((todo) => !todo.completed).length,
  }))

  const allCompleted = computed(
    () => todos.value.length > 0 && todos.value.every((todo) => todo.completed),
  )

  // 方法 (actions)
  function addTodo(title) {
    title = title.trim()
    if (!title) return

    todos.value.push({
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date(),
    })
  }

  function removeTodo(id) {
    const index = todos.value.findIndex((todo) => todo.id === id)
    if (index !== -1) {
      todos.value.splice(index, 1)
    }
  }

  function updateTodo(id, data) {
    const todo = todos.value.find((todo) => todo.id === id)
    if (todo) {
      Object.assign(todo, data)
    }
  }

  function toggleTodo(id) {
    const todo = todos.value.find((todo) => todo.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  function toggleAllTodos(completed) {
    todos.value.forEach((todo) => {
      todo.completed = completed
    })
  }

  function clearCompleted() {
    todos.value = todos.value.filter((todo) => !todo.completed)
  }

  function setFilter(newFilter) {
    filter.value = newFilter
  }

  // 返回所有狀態和方法
  return {
    todos,
    filter,
    filteredTodos,
    counts,
    allCompleted,
    addTodo,
    removeTodo,
    updateTodo,
    toggleTodo,
    toggleAllTodos,
    clearCompleted,
    setFilter,
  }
})
