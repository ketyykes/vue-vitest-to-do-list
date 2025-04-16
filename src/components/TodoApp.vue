<script setup>
import { useTodoStore } from '../stores/todoStore'
import TodoFilter from './TodoFilter.vue'
import TodoInput from './TodoInput.vue'
import TodoList from './TodoList.vue'

const todoStore = useTodoStore()

const toggleAllTodos = () => {
  todoStore.toggleAllTodos(!todoStore.allCompleted)
}
</script>

<template>
  <div class="max-w-lg mx-auto p-4">
    <h1 class="text-2xl font-bold text-center mb-6">待辦事項清單</h1>

    <TodoInput />

    <div v-if="todoStore.todos.length > 0" class="flex items-center mb-4 mt-2">
      <button
        @click="toggleAllTodos"
        class="text-sm text-gray-600 hover:text-gray-800 flex items-center"
        data-testid="toggle-all"
      >
        <span class="mr-2">{{
          todoStore.allCompleted ? '取消全部完成' : '標記全部完成'
        }}</span>
        <span class="text-xs">
          ({{ todoStore.counts.completed }}/{{ todoStore.counts.total }})
        </span>
      </button>
    </div>

    <TodoList />

    <TodoFilter v-if="todoStore.todos.length > 0" />
  </div>
</template>
