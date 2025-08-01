<script setup>
import { useTodos } from '@/composables/useTodos'

import TodoFilter from './TodoFilter.vue'
import TodoInput from './TodoInput.vue'
import TodoList from './TodoList.vue'
import TodoToggleAll from './TodoToggleAll.vue'

// 使用 useTodos composable
const {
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
} = useTodos()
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
