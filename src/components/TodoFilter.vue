<script setup>
const props = defineProps({
  filter: {
    type: String,
    required: true,
  },
  counts: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['set-filter', 'clear-completed'])

const filters = [
  { label: '全部', value: 'all' },
  { label: '待完成', value: 'active' },
  { label: '已完成', value: 'completed' },
]

const clearCompleted = () => {
  emit('clear-completed')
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
      {{ counts.active }} 個待辦事項
    </div>

    <div class="flex space-x-1 mb-2 sm:mb-0">
      <button
        v-for="filterOption in filters"
        :key="filterOption.value"
        @click="emit('set-filter', filterOption.value)"
        class="px-3 py-1 rounded text-sm"
        :class="{
          'bg-blue-500 text-white': filter === filterOption.value,
          'bg-gray-200 text-gray-700 hover:bg-gray-300':
            filter !== filterOption.value,
        }"
        :data-testid="`filter-${filterOption.value}`"
      >
        {{ filterOption.label }}
      </button>
    </div>

    <button
      v-if="counts.completed > 0"
      @click="clearCompleted"
      class="text-sm text-red-500 hover:text-red-700"
      data-testid="clear-completed"
    >
      清除已完成項目
    </button>
  </div>
</template>
