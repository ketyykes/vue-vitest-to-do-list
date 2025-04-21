<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['toggle-todo', 'remove-todo', 'update-todo'])
</script>

<template>
  <div
    class="todo-list mt-4 border rounded-md bg-white shadow-sm"
    data-testid="todo-list"
  >
    <div v-if="todos.length === 0" class="p-4 text-center text-gray-500">
      無待辦事項
    </div>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle-todo="(id) => emit('toggle-todo', id)"
      @remove-todo="(id) => emit('remove-todo', id)"
      @update-todo="(id, data) => emit('update-todo', id, data)"
    />
  </div>
</template>
