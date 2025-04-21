<script setup>
import { computed, ref } from 'vue'

import TodoFilter from './TodoFilter.vue'
import TodoInput from './TodoInput.vue'
import TodoList from './TodoList.vue'
import TodoToggleAll from './TodoToggleAll.vue'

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

// 方法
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
</script>

<template>
  <div class="max-w-lg mx-auto p-4">
    <h1 class="text-2xl font-bold text-center mb-6">待辦事項清單</h1>

    <!-- TodoInput: 用於新增待辦事項的輸入框元件 -->
    <TodoInput @add-todo="addTodo" />

    <!-- TodoToggleAll: 用於一鍵切換所有待辦事項的完成狀態 -->
    <TodoToggleAll
      v-if="todos.length > 0"
      :all-completed="allCompleted"
      :counts="counts"
      @toggle-all="toggleAllTodos"
    />

    <!-- TodoList: 顯示所有待辦事項列表的主要元件 -->
    <TodoList
      :todos="filteredTodos"
      @toggle-todo="toggleTodo"
      @remove-todo="removeTodo"
      @update-todo="updateTodo"
    />

    <!-- TodoFilter: 過濾待辦事項（全部/已完成/未完成）的選項元件 -->
    <TodoFilter
      v-if="todos.length > 0"
      :filter="filter"
      :counts="counts"
      @set-filter="setFilter"
      @clear-completed="clearCompleted"
    />
  </div>
</template>
