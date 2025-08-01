import { ref } from 'vue'

export function useTodoEdit(initialTitle = '') {
  // 狀態
  const isEditing = ref(false)
  const editText = ref(initialTitle)

  // 方法
  function startEditing(currentTitle) {
    isEditing.value = true
    editText.value = currentTitle
  }

  function saveEdit(onSave) {
    const trimmedText = editText.value.trim()
    if (!trimmedText) {
      cancelEdit()
      return false
    }

    if (typeof onSave === 'function') {
      onSave(trimmedText)
    }
    
    isEditing.value = false
    return true
  }

  function cancelEdit(originalTitle = '') {
    isEditing.value = false
    editText.value = originalTitle
  }

  function resetEdit() {
    isEditing.value = false
    editText.value = ''
  }

  return {
    // 狀態
    isEditing,
    editText,
    // 方法
    startEditing,
    saveEdit,
    cancelEdit,
    resetEdit,
  }
}