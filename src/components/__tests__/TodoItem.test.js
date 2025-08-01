import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoItem from '../TodoItem.vue'

// Mock the useTodoEdit composable
const mockUseTodoEdit = {
  isEditing: false,
  editText: '',
  startEditing: vi.fn(),
  saveEdit: vi.fn(),
  cancelEdit: vi.fn()
}

vi.mock('@/composables/useTodoEdit', () => ({
  useTodoEdit: () => mockUseTodoEdit
}))

describe('TodoItem', () => {
  const mockTodo = {
    id: 1,
    title: '測試待辦事項',
    completed: false
  }

  beforeEach(() => {
    vi.clearAllMocks()
    mockUseTodoEdit.isEditing = false
    mockUseTodoEdit.editText = ''
  })

  describe('Rendering', () => {
    it('renders todo item correctly', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      expect(wrapper.find('[data-testid="todo-item"]').exists()).toBe(true)
      expect(wrapper.find(`[data-testid="todo-checkbox-${mockTodo.id}"]`).exists()).toBe(true)
      expect(wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`).exists()).toBe(true)
      expect(wrapper.find(`[data-testid="edit-button-${mockTodo.id}"]`).exists()).toBe(true)
      expect(wrapper.find(`[data-testid="delete-button-${mockTodo.id}"]`).exists()).toBe(true)
    })

    it('displays todo title correctly', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const titleElement = wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`)
      expect(titleElement.text()).toBe(mockTodo.title)
    })

    it('shows checkbox checked state correctly', () => {
      const completedTodo = { ...mockTodo, completed: true }
      const wrapper = mount(TodoItem, {
        props: { todo: completedTodo }
      })

      const checkbox = wrapper.find(`[data-testid="todo-checkbox-${mockTodo.id}"]`)
      expect(checkbox.element.checked).toBe(true)
    })

    it('shows checkbox unchecked state correctly', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const checkbox = wrapper.find(`[data-testid="todo-checkbox-${mockTodo.id}"]`)
      expect(checkbox.element.checked).toBe(false)
    })

    it('applies completed styling when todo is completed', () => {
      const completedTodo = { ...mockTodo, completed: true }
      const wrapper = mount(TodoItem, {
        props: { todo: completedTodo }
      })

      const titleElement = wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`)
      expect(titleElement.classes()).toContain('line-through')
      expect(titleElement.classes()).toContain('text-gray-400')
    })

    it('does not apply completed styling when todo is not completed', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const titleElement = wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`)
      expect(titleElement.classes()).not.toContain('line-through')
      expect(titleElement.classes()).not.toContain('text-gray-400')
    })
  })

  describe('Edit Mode', () => {
    beforeEach(() => {
      mockUseTodoEdit.isEditing = true
      mockUseTodoEdit.editText = '編輯中的文字'
    })

    it('shows edit input when in editing mode', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      expect(wrapper.find(`[data-testid="edit-input-${mockTodo.id}"]`).exists()).toBe(true)
      expect(wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`).exists()).toBe(false)
    })

    it('hides edit button when in editing mode', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      expect(wrapper.find(`[data-testid="edit-button-${mockTodo.id}"]`).exists()).toBe(false)
    })

    it('shows edit input with correct value', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const editInput = wrapper.find(`[data-testid="edit-input-${mockTodo.id}"]`)
      expect(editInput.element.value).toBe('編輯中的文字')
    })

    it('applies editing background style', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const todoItem = wrapper.find('[data-testid="todo-item"]')
      expect(todoItem.classes()).toContain('bg-gray-50')
    })
  })

  describe('Events', () => {
    it('emits toggle-todo when checkbox is clicked', async () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const checkbox = wrapper.find(`[data-testid="todo-checkbox-${mockTodo.id}"]`)
      await checkbox.trigger('change')

      expect(wrapper.emitted()).toHaveProperty('toggle-todo')
      expect(wrapper.emitted('toggle-todo')[0]).toEqual([mockTodo.id])
    })

    it('emits remove-todo when delete button is clicked', async () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const deleteButton = wrapper.find(`[data-testid="delete-button-${mockTodo.id}"]`)
      await deleteButton.trigger('click')

      expect(wrapper.emitted()).toHaveProperty('remove-todo')
      expect(wrapper.emitted('remove-todo')[0]).toEqual([mockTodo.id])
    })

    it('calls startEditing when edit button is clicked', async () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const editButton = wrapper.find(`[data-testid="edit-button-${mockTodo.id}"]`)
      await editButton.trigger('click')

      expect(mockUseTodoEdit.startEditing).toHaveBeenCalledWith(mockTodo.title)
    })

    it('calls startEditing when title is double-clicked', async () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const titleElement = wrapper.find(`[data-testid="todo-title-${mockTodo.id}"]`)
      await titleElement.trigger('dblclick')

      expect(mockUseTodoEdit.startEditing).toHaveBeenCalledWith(mockTodo.title)
    })

    it('calls saveEdit when edit form is submitted', async () => {
      mockUseTodoEdit.isEditing = true
      mockUseTodoEdit.saveEdit = vi.fn((callback) => callback('新標題'))

      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const form = wrapper.find('form')
      await form.trigger('submit.prevent')

      expect(mockUseTodoEdit.saveEdit).toHaveBeenCalled()
      
      // Check if the callback emits update-todo
      expect(wrapper.emitted()).toHaveProperty('update-todo')
      expect(wrapper.emitted('update-todo')[0]).toEqual([mockTodo.id, { title: '新標題' }])
    })

    it('calls cancelEdit when escape key is pressed in edit input', async () => {
      mockUseTodoEdit.isEditing = true

      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const editInput = wrapper.find(`[data-testid="edit-input-${mockTodo.id}"]`)
      await editInput.trigger('keyup.esc')

      expect(mockUseTodoEdit.cancelEdit).toHaveBeenCalledWith(mockTodo.title)
    })
  })

  describe('Props Validation', () => {
    it('requires todo prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      
      expect(() => {
        mount(TodoItem, {
          props: {}
        })
      }).toThrow()

      consoleWarn.mockRestore()
      consoleError.mockRestore()
    })

    it('accepts valid todo object', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoItem, {
        props: { todo: mockTodo }
      })

      expect(consoleWarn).not.toHaveBeenCalled()
      consoleWarn.mockRestore()
    })
  })

  describe('Custom Directive', () => {
    it('applies v-focus directive to edit input', () => {
      mockUseTodoEdit.isEditing = true

      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const editInput = wrapper.find(`[data-testid="edit-input-${mockTodo.id}"]`)
      expect(editInput.exists()).toBe(true)
      
      // Note: Testing focus in jsdom is limited
      // The v-focus directive should call focus() on the element when mounted
    })
  })

  describe('CSS Classes', () => {
    it('has correct container classes', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const container = wrapper.find('[data-testid="todo-item"]')
      expect(container.classes()).toContain('flex')
      expect(container.classes()).toContain('items-center')
      expect(container.classes()).toContain('p-3')
      expect(container.classes()).toContain('border-b')
      expect(container.classes()).toContain('border-gray-200')
      expect(container.classes()).toContain('group')
      expect(container.classes()).toContain('hover:bg-gray-50')
    })

    it('has correct button visibility classes', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const buttonContainer = wrapper.find('.flex.items-center.invisible.group-hover\\:visible')
      expect(buttonContainer.exists()).toBe(true)
      expect(buttonContainer.classes()).toContain('ml-2')
    })
  })

  describe('Accessibility', () => {
    it('has proper form structure for editing', () => {
      mockUseTodoEdit.isEditing = true

      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const form = wrapper.find('form')
      const input = wrapper.find('input[type="text"]')

      expect(form.exists()).toBe(true)
      expect(input.exists()).toBe(true)
    })

    it('has meaningful button text', () => {
      const wrapper = mount(TodoItem, {
        props: { todo: mockTodo }
      })

      const editButton = wrapper.find(`[data-testid="edit-button-${mockTodo.id}"]`)
      const deleteButton = wrapper.find(`[data-testid="delete-button-${mockTodo.id}"]`)

      expect(editButton.text()).toBe('編輯')
      expect(deleteButton.text()).toBe('刪除')
    })
  })
})