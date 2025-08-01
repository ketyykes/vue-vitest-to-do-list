<script setup>
import { useTodoEdit } from '@/composables/useTodoEdit'

const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['toggle-todo', 'remove-todo', 'update-todo'])

// 使用 useTodoEdit composable
const { isEditing, editText, startEditing, saveEdit, cancelEdit } = useTodoEdit()

// 自訂指令：自動聚焦於輸入欄位
const vFocus = {
  mounted(el) {
    el.focus()
  },
}

const toggleComplete = () => {
  emit('toggle-todo', props.todo.id)
}

const removeTodo = () => {
  emit('remove-todo', props.todo.id)
}

const handleStartEditing = () => {
  startEditing(props.todo.title)
}

const handleSaveEdit = () => {
  saveEdit((newTitle) => {
    emit('update-todo', props.todo.id, { title: newTitle })
  })
}

const handleCancelEdit = () => {
  cancelEdit(props.todo.title)
}
</script>

<template>
  <div
    class="flex items-center p-3 border-b border-gray-200 group hover:bg-gray-50"
    :class="{ 'bg-gray-50': isEditing }"
    data-testid="todo-item"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="toggleComplete"
      class="w-5 h-5 mr-3 cursor-pointer"
      :data-testid="`todo-checkbox-${todo.id}`"
    />

    <div v-if="!isEditing" class="flex-grow">
      <span
        :class="{ 'line-through text-gray-400': todo.completed }"
        @dblclick="handleStartEditing"
        :data-testid="`todo-title-${todo.id}`"
      >
        {{ todo.title }}
      </span>
    </div>

    <div v-else class="flex-grow">
      <form @submit.prevent="handleSaveEdit" class="flex">
        <input
          v-model="editText"
          type="text"
          class="w-full p-1 border border-gray-300 rounded"
          :data-testid="`edit-input-${todo.id}`"
          @keyup.esc="handleCancelEdit"
          ref="editInput"
          v-focus
        />
      </form>
    </div>

    <div class="flex items-center invisible group-hover:visible ml-2">
      <button
        v-if="!isEditing"
        @click="handleStartEditing"
        class="text-blue-500 hover:text-blue-700 mr-2"
        :data-testid="`edit-button-${todo.id}`"
      >
        編輯
      </button>
      <button
        @click="removeTodo"
        class="text-red-500 hover:text-red-700"
        :data-testid="`delete-button-${todo.id}`"
      >
        刪除
      </button>
    </div>
  </div>
</template>
