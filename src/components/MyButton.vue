<script setup>
import { computed } from 'vue'

const props = defineProps({
  // 按鈕內容
  label: {
    type: String,
    default: '',
  },
  // 主要樣式類型 (primary, secondary, danger)
  variant: {
    type: String,
    default: 'secondary',
  },
  // 是否為選中狀態
  active: {
    type: Boolean,
    default: false,
  },
  // 自定義額外的 class
  customClass: {
    type: String,
    default: '',
  },
  // 測試用的 data-testid
  testId: {
    type: String,
    default: '',
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}

// 計算不同樣式的 class
const buttonClass = computed(() => {
  const baseClass = 'px-3 py-1 rounded text-sm'
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
    success: 'bg-green-500 text-white hover:bg-green-600',
    danger: 'bg-red-500 text-white hover:bg-red-700',
    purple: 'bg-purple-500 text-white hover:bg-purple-600',
    warning: 'bg-purple-500 text-white hover:bg-purple-600',
  }

  // 如果按鈕被激活，則使用對應的樣式
  const activeClass = props.active
    ? variantClasses[props.variant]
    : variantClasses.secondary

  return `${baseClass} ${activeClass} ${props.customClass}`
})
</script>

<template>
  <button
    :class="buttonClass"
    @click="handleClick"
    :data-testid="testId"
    :disabled="disabled"
  >
    <slot>{{ label }}</slot>
  </button>
</template>
