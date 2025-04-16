<script setup>
import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()
const filters = [
  { label: '全部', value: 'all' },
  { label: '待完成', value: 'active' },
  { label: '已完成', value: 'completed' },
]

const clearCompleted = () => {
  todoStore.clearCompleted()
}
</script>

<template>
  <div
    class="flex flex-wrap items-center justify-between mt-4 px-2 py-3 bg-gray-50 border rounded-md"
  >
    <div
      class="text-sm text-gray-600 mr-4 mb-2 sm:mb-0"
      data-testid="todo-count"
    >
      {{ todoStore.counts.active }} 個待辦事項
    </div>

    <div class="flex space-x-1 mb-2 sm:mb-0">
      <button
        v-for="filter in filters"
        :key="filter.value"
        @click="todoStore.setFilter(filter.value)"
        class="px-3 py-1 rounded text-sm"
        :class="{
          'bg-blue-500 text-white': todoStore.filter === filter.value,
          'bg-gray-200 text-gray-700 hover:bg-gray-300':
            todoStore.filter !== filter.value,
        }"
        :data-testid="`filter-${filter.value}`"
      >
        {{ filter.label }}
      </button>
    </div>

    <button
      v-if="todoStore.counts.completed > 0"
      @click="clearCompleted"
      class="text-sm text-red-500 hover:text-red-700"
      data-testid="clear-completed"
    >
      清除已完成項目
    </button>
  </div>
</template>
