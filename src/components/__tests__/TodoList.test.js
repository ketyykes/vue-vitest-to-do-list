import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoList from '../TodoList.vue'
import TodoItem from '../TodoItem.vue'

// Mock TodoItem component
const MockTodoItem = {
  template: '<div data-testid="mock-todo-item" @click="$emit(\'toggle-todo\', todo.id)">{{ todo.title }}</div>',
  props: ['todo'],
  emits: ['toggle-todo', 'remove-todo', 'update-todo']
}

describe('TodoList', () => {
  const mockTodos = [
    {
      id: 1,
      title: '第一個待辦事項',
      completed: false
    },
    {
      id: 2,
      title: '第二個待辦事項',
      completed: true
    },
    {
      id: 3,
      title: '第三個待辦事項',
      completed: false
    }
  ]

  describe('Rendering', () => {
    it('renders todo list container correctly', () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoList = wrapper.find('[data-testid="todo-list"]')
      expect(todoList.exists()).toBe(true)
      expect(todoList.classes()).toContain('todo-list')
      expect(todoList.classes()).toContain('mt-4')
      expect(todoList.classes()).toContain('border')
      expect(todoList.classes()).toContain('rounded-md')
      expect(todoList.classes()).toContain('bg-white')
      expect(todoList.classes()).toContain('shadow-sm')
    })

    it('renders TodoItem components for each todo', () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoItems = wrapper.findAllComponents(MockTodoItem)
      expect(todoItems).toHaveLength(mockTodos.length)
    })

    it('passes correct props to TodoItem components', () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoItems = wrapper.findAllComponents(MockTodoItem)
      
      todoItems.forEach((item, index) => {
        expect(item.props('todo')).toEqual(mockTodos[index])
      })
    })

    it('renders TodoItem components in correct order', () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoItems = wrapper.findAllComponents(MockTodoItem)
      
      // Verify the todos are passed in correct order (implicit key test)
      todoItems.forEach((item, index) => {
        expect(item.props('todo')).toEqual(mockTodos[index])
      })
    })
  })

  describe('Empty State', () => {
    it('shows empty message when no todos', () => {
      const wrapper = mount(TodoList, {
        props: { todos: [] },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const emptyMessage = wrapper.find('.p-4.text-center.text-gray-500')
      expect(emptyMessage.exists()).toBe(true)
      expect(emptyMessage.text()).toBe('無待辦事項')
    })

    it('does not show empty message when todos exist', () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const emptyMessage = wrapper.find('.p-4.text-center.text-gray-500')
      expect(emptyMessage.exists()).toBe(false)
    })

    it('does not render TodoItem components when empty', () => {
      const wrapper = mount(TodoList, {
        props: { todos: [] },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoItems = wrapper.findAllComponents(MockTodoItem)
      expect(todoItems).toHaveLength(0)
    })
  })

  describe('Event Handling', () => {
    it('emits toggle-todo event when TodoItem emits it', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const firstTodoItem = wrapper.findComponent(MockTodoItem)
      await firstTodoItem.vm.$emit('toggle-todo', 1)

      expect(wrapper.emitted()).toHaveProperty('toggle-todo')
      expect(wrapper.emitted('toggle-todo')[0]).toEqual([1])
    })

    it('emits remove-todo event when TodoItem emits it', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const firstTodoItem = wrapper.findComponent(MockTodoItem)
      await firstTodoItem.vm.$emit('remove-todo', 1)

      expect(wrapper.emitted()).toHaveProperty('remove-todo')
      expect(wrapper.emitted('remove-todo')[0]).toEqual([1])
    })

    it('emits update-todo event when TodoItem emits it', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const firstTodoItem = wrapper.findComponent(MockTodoItem)
      await firstTodoItem.vm.$emit('update-todo', 1, { title: '更新的標題' })

      expect(wrapper.emitted()).toHaveProperty('update-todo')
      expect(wrapper.emitted('update-todo')[0]).toEqual([1, { title: '更新的標題' }])
    })

    it('handles multiple events from different TodoItems', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      const todoItems = wrapper.findAllComponents(MockTodoItem)
      
      // Emit events from different TodoItems
      await todoItems[0].vm.$emit('toggle-todo', mockTodos[0].id)
      await todoItems[1].vm.$emit('remove-todo', mockTodos[1].id)
      await todoItems[2].vm.$emit('update-todo', mockTodos[2].id, { title: '新標題' })

      expect(wrapper.emitted('toggle-todo')).toHaveLength(1)
      expect(wrapper.emitted('remove-todo')).toHaveLength(1)
      expect(wrapper.emitted('update-todo')).toHaveLength(1)

      expect(wrapper.emitted('toggle-todo')[0]).toEqual([mockTodos[0].id])
      expect(wrapper.emitted('remove-todo')[0]).toEqual([mockTodos[1].id])
      expect(wrapper.emitted('update-todo')[0]).toEqual([mockTodos[2].id, { title: '新標題' }])
    })
  })

  describe('Props Validation', () => {
    it('requires todos prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      
      expect(() => {
        mount(TodoList, {
          props: {},
          global: {
            components: {
              TodoItem: MockTodoItem
            }
          }
        })
      }).toThrow()

      consoleWarn.mockRestore()
      consoleError.mockRestore()
    })

    it('accepts valid todos array', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      expect(consoleWarn).not.toHaveBeenCalled()
      consoleWarn.mockRestore()
    })

    it('accepts empty todos array', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoList, {
        props: { todos: [] },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      expect(consoleWarn).not.toHaveBeenCalled()
      consoleWarn.mockRestore()
    })
  })

  describe('Integration with Real TodoItem', () => {
    it('works with real TodoItem component', () => {
      // Mock the useTodoEdit composable for real TodoItem
      vi.mock('@/composables/useTodoEdit', () => ({
        useTodoEdit: () => ({
          isEditing: false,
          editText: '',
          startEditing: vi.fn(),
          saveEdit: vi.fn(),
          cancelEdit: vi.fn()
        })
      }))

      const wrapper = mount(TodoList, {
        props: { todos: mockTodos }
      })

      const todoItems = wrapper.findAllComponents(TodoItem)
      expect(todoItems).toHaveLength(mockTodos.length)
    })
  })

  describe('Reactivity', () => {
    it('updates when todos prop changes', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      expect(wrapper.findAllComponents(MockTodoItem)).toHaveLength(3)

      const newTodos = [mockTodos[0]]
      await wrapper.setProps({ todos: newTodos })

      expect(wrapper.findAllComponents(MockTodoItem)).toHaveLength(1)
    })

    it('shows empty state when todos become empty', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: mockTodos },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      expect(wrapper.find('.p-4.text-center.text-gray-500').exists()).toBe(false)

      await wrapper.setProps({ todos: [] })

      expect(wrapper.find('.p-4.text-center.text-gray-500').exists()).toBe(true)
      expect(wrapper.find('.p-4.text-center.text-gray-500').text()).toBe('無待辦事項')
    })

    it('hides empty state when todos are added', async () => {
      const wrapper = mount(TodoList, {
        props: { todos: [] },
        global: {
          components: {
            TodoItem: MockTodoItem
          }
        }
      })

      expect(wrapper.find('.p-4.text-center.text-gray-500').exists()).toBe(true)

      await wrapper.setProps({ todos: mockTodos })

      expect(wrapper.find('.p-4.text-center.text-gray-500').exists()).toBe(false)
      expect(wrapper.findAllComponents(MockTodoItem)).toHaveLength(3)
    })
  })
})