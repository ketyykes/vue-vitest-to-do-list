<script setup>
const props = defineProps({
  allCompleted: {
    type: Boolean,
    required: true,
  },
  counts: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle-all'])

const toggleAllTodos = () => {
  emit('toggle-all', !props.allCompleted)
}
</script>

<template>
  <div class="flex items-center mb-4 mt-2">
    <button
      @click="toggleAllTodos"
      class="text-sm bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-800 flex items-center px-3 py-1 rounded-md"
      data-testid="toggle-all"
    >
      <span class="mr-2">{{
        allCompleted ? '取消全部完成' : '標記全部完成'
      }}</span>
      <span class="text-xs"> ({{ counts.completed }}/{{ counts.total }}) </span>
    </button>
  </div>
</template>
