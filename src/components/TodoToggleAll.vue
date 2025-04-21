<script setup>
import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()

const toggleAllTodos = () => {
  todoStore.toggleAllTodos(!todoStore.allCompleted)
}
</script>

<template>
  <div v-if="todoStore.todos.length > 0" class="flex items-center mb-4 mt-2">
    <button
      @click="toggleAllTodos"
      class="text-sm bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-800 flex items-center px-3 py-1 rounded-md"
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
</template>
