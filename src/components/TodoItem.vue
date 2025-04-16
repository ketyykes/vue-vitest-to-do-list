<script setup>
import { ref } from 'vue'

import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()
const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

const isEditing = ref(false)
const editText = ref(props.todo.title)

const toggleComplete = () => {
  todoStore.toggleTodo(props.todo.id)
}

const removeTodo = () => {
  todoStore.removeTodo(props.todo.id)
}

const startEditing = () => {
  isEditing.value = true
  editText.value = props.todo.title
}

const saveEdit = () => {
  if (editText.value.trim()) {
    todoStore.updateTodo(props.todo.id, { title: editText.value.trim() })
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
  editText.value = props.todo.title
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
        @dblclick="startEditing"
        :data-testid="`todo-title-${todo.id}`"
      >
        {{ todo.title }}
      </span>
    </div>

    <div v-else class="flex-grow">
      <form @submit.prevent="saveEdit" class="flex">
        <input
          v-model="editText"
          type="text"
          class="w-full p-1 border border-gray-300 rounded"
          :data-testid="`edit-input-${todo.id}`"
          @keyup.esc="cancelEdit"
          ref="editInput"
          v-focus
        />
      </form>
    </div>

    <div class="flex items-center invisible group-hover:visible ml-2">
      <button
        v-if="!isEditing"
        @click="startEditing"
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

<script>
// 自訂指令：自動聚焦於輸入欄位
export default {
  directives: {
    focus: {
      mounted(el) {
        el.focus()
      },
    },
  },
}
</script>
