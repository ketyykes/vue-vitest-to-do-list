<script setup>
import { ref } from 'vue'

import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()
const newTodo = ref('')

const addTodo = () => {
  todoStore.addTodo(newTodo.value)
  newTodo.value = ''
}
</script>

<template>
  <div class="flex items-center mb-4">
    <form @submit.prevent="addTodo" class="flex w-full">
      <input
        v-model="newTodo"
        type="text"
        placeholder="新增待辦事項..."
        class="flex-grow border border-gray-300 rounded-l px-4 py-2 focus:outline-none focus:border-blue-500"
        data-testid="new-todo-input"
      />
      <button
        type="submit"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r"
        data-testid="add-todo-button"
      >
        新增
      </button>
    </form>
  </div>
</template>
