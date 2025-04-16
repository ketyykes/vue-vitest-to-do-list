<script setup>
import { useTodoStore } from '../stores/todoStore'
import TodoItem from './TodoItem.vue'

const todoStore = useTodoStore()

// 顯示過濾器和篩選結果的調試資訊
// console.log('當前過濾條件：', todoStore.filter)
// console.log('篩選後待辦事項數量：', todoStore.filteredTodos.length)
// console.log('總待辦事項數量：', todoStore.todos.length)
</script>

<template>
  <div
    class="todo-list mt-4 border rounded-md bg-white shadow-sm"
    data-testid="todo-list"
  >
    <div
      v-if="todoStore.filteredTodos.length === 0"
      class="p-4 text-center text-gray-500"
    >
      無待辦事項
    </div>
    <TodoItem
      v-for="todo in todoStore.filteredTodos"
      :key="todo.id"
      :todo="todo"
    />
  </div>
</template>
