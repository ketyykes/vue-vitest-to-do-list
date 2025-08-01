import { computed, ref } from 'vue'

export function useTodos() {
  // 狀態
  const todos = ref([])
  const filter = ref('all')

  // 計算屬性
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

  // 輔助函數：生成唯一ID
  function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  // 方法
  function addTodo(title) {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    todos.value.push({
      id: generateId(),
      title: trimmedTitle,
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
    // 狀態
    todos,
    filter,
    // 計算屬性
    filteredTodos,
    counts,
    allCompleted,
    // 方法
    addTodo,
    removeTodo,
    updateTodo,
    toggleTodo,
    toggleAllTodos,
    clearCompleted,
    setFilter,
  }
}