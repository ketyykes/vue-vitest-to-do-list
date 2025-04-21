<script setup>
import { useTodoStore } from '../stores/todoStore'
import TodoFilter from './TodoFilter.vue'
import TodoInput from './TodoInput.vue'
import TodoList from './TodoList.vue'
import TodoToggleAll from './TodoToggleAll.vue'

const todoStore = useTodoStore()
</script>

<template>
  <div class="max-w-lg mx-auto p-4">
    <h1 class="text-2xl font-bold text-center mb-6">待辦事項清單</h1>

    <!-- TodoInput: 用於新增待辦事項的輸入框元件 -->
    <TodoInput />

    <!-- TodoToggleAll: 用於一鍵切換所有待辦事項的完成狀態 -->
    <TodoToggleAll />

    <!-- TodoList: 顯示所有待辦事項列表的主要元件 -->
    <TodoList />

    <!-- TodoFilter: 過濾待辦事項（全部/已完成/未完成）的選項元件 -->
    <TodoFilter v-if="todoStore.todos.length > 0" />
  </div>
</template>
