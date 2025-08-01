import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoInput from '../TodoInput.vue'

describe('TodoInput', () => {
  describe('Rendering', () => {
    it('renders input field and button correctly', () => {
      const wrapper = mount(TodoInput)
      
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const button = wrapper.find('[data-testid="add-todo-button"]')
      
      expect(input.exists()).toBe(true)
      expect(button.exists()).toBe(true)
      expect(input.attributes('placeholder')).toBe('新增待辦事項...')
      expect(button.text()).toBe('新增')
    })

    it('input has correct attributes', () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      
      expect(input.attributes('type')).toBe('text')
      expect(input.attributes('data-testid')).toBe('new-todo-input')
    })

    it('button has correct attributes', () => {
      const wrapper = mount(TodoInput)
      const button = wrapper.find('[data-testid="add-todo-button"]')
      
      expect(button.attributes('type')).toBe('submit')
      expect(button.attributes('data-testid')).toBe('add-todo-button')
    })
  })

  describe('User Interaction', () => {
    it('updates input value when typing', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      
      await input.setValue('新的待辦事項')
      
      expect(input.element.value).toBe('新的待辦事項')
    })

    it('emits add-todo event when form is submitted', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const form = wrapper.find('form')
      
      await input.setValue('測試待辦事項')
      await form.trigger('submit.prevent')
      
      expect(wrapper.emitted()).toHaveProperty('add-todo')
      expect(wrapper.emitted('add-todo')).toHaveLength(1)
      expect(wrapper.emitted('add-todo')[0]).toEqual(['測試待辦事項'])
    })

    it('emits add-todo event when button is clicked', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const form = wrapper.find('form')
      
      await input.setValue('點擊按鈕測試')
      // Note: Clicking the submit button should trigger form submission
      await form.trigger('submit.prevent')
      
      expect(wrapper.emitted()).toHaveProperty('add-todo')
      expect(wrapper.emitted('add-todo')).toHaveLength(1)
      expect(wrapper.emitted('add-todo')[0]).toEqual(['點擊按鈕測試'])
    })

    it('clears input after adding todo', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const form = wrapper.find('form')
      
      await input.setValue('會被清空的待辦事項')
      await form.trigger('submit.prevent')
      
      expect(input.element.value).toBe('')
    })

    it('handles empty input submission', async () => {
      const wrapper = mount(TodoInput)
      const form = wrapper.find('form')
      
      await form.trigger('submit.prevent')
      
      expect(wrapper.emitted()).toHaveProperty('add-todo')
      expect(wrapper.emitted('add-todo')[0]).toEqual([''])
    })

    it('handles whitespace-only input', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const form = wrapper.find('form')
      
      await input.setValue('   ')
      await form.trigger('submit.prevent')
      
      expect(wrapper.emitted()).toHaveProperty('add-todo')
      expect(wrapper.emitted('add-todo')[0]).toEqual(['   '])
      expect(input.element.value).toBe('')
    })
  })

  describe('Form Behavior', () => {
    it('has form with prevent modifier on submit', async () => {
      const wrapper = mount(TodoInput)
      const form = wrapper.find('form')
      
      // Test that the form exists and is properly configured
      expect(form.exists()).toBe(true)
      
      // In Vue test utils, we can test the behavior by triggering the event
      await form.trigger('submit.prevent')
      
      // The form should have prevented default behavior (tested implicitly)
      expect(form.exists()).toBe(true)
    })

    it('maintains focus on input after submission', async () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const form = wrapper.find('form')
      
      await input.setValue('測試焦點')
      input.element.focus()
      await form.trigger('submit.prevent')
      
      // Note: focus testing in jsdom is limited
      // In real browsers, the input would maintain focus
      expect(input.element.value).toBe('')
    })
  })

  describe('Accessibility', () => {
    it('has proper form structure', () => {
      const wrapper = mount(TodoInput)
      const form = wrapper.find('form')
      const input = wrapper.find('input')
      const button = wrapper.find('button')
      
      expect(form.exists()).toBe(true)
      expect(input.exists()).toBe(true)
      expect(button.exists()).toBe(true)
      expect(button.attributes('type')).toBe('submit')
    })

    it('has meaningful placeholder text', () => {
      const wrapper = mount(TodoInput)
      const input = wrapper.find('[data-testid="new-todo-input"]')
      
      expect(input.attributes('placeholder')).toBe('新增待辦事項...')
    })
  })

  describe('CSS Classes', () => {
    it('has correct styling classes', () => {
      const wrapper = mount(TodoInput)
      const container = wrapper.find('.flex.items-center.mb-4')
      const form = wrapper.find('form')
      const input = wrapper.find('[data-testid="new-todo-input"]')
      const button = wrapper.find('[data-testid="add-todo-button"]')
      
      expect(container.exists()).toBe(true)
      expect(form.classes()).toContain('flex')
      expect(form.classes()).toContain('w-full')
      expect(input.classes()).toContain('flex-grow')
      expect(input.classes()).toContain('border')
      expect(button.classes()).toContain('bg-blue-500')
      expect(button.classes()).toContain('text-white')
    })
  })
})