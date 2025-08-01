<script setup>
import MyButton from './MyButton.vue'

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

const getFilterVariant = (value) => {
  if (value === 'all') return 'primary'
  if (value === 'active') return 'success'
  if (value === 'completed') return 'warning'
  return 'secondary'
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
      <MyButton
        v-for="filterOption in filters"
        :key="filterOption.value"
        :label="filterOption.label"
        :active="filter === filterOption.value"
        :variant="getFilterVariant(filterOption.value)"
        :testId="`filter-${filterOption.value}`"
        @click="emit('set-filter', filterOption.value)"
      />
    </div>

    <MyButton
      v-if="counts.completed > 0"
      label="清除已完成項目"
      variant="danger"
      customClass="text-sm"
      testId="clear-completed"
      @click="clearCompleted"
    />
  </div>
</template>
