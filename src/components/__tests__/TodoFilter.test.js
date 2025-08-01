import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoFilter from '../TodoFilter.vue'
import MyButton from '../MyButton.vue'

// Mock MyButton component
const MockMyButton = {
  template: `
    <button 
      :data-testid="testId" 
      :class="{ active: active }"
      @click="$emit('click')"
    >
      {{ label }}
    </button>
  `,
  props: ['label', 'active', 'variant', 'testId', 'customClass'],
  emits: ['click']
}

describe('TodoFilter', () => {
  const mockCounts = {
    all: 5,
    active: 3,
    completed: 2
  }

  const defaultProps = {
    filter: 'all',
    counts: mockCounts
  }

  describe('Rendering', () => {
    it('renders filter container correctly', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const container = wrapper.find('.flex.flex-wrap.items-center.justify-between')
      expect(container.exists()).toBe(true)
      expect(container.classes()).toContain('mt-4')
      expect(container.classes()).toContain('px-2')
      expect(container.classes()).toContain('py-3')
      expect(container.classes()).toContain('bg-gray-50')
      expect(container.classes()).toContain('border')
      expect(container.classes()).toContain('rounded-md')
    })

    it('displays todo count correctly', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const countElement = wrapper.find('[data-testid="todo-count"]')
      expect(countElement.exists()).toBe(true)
      expect(countElement.text()).toBe(`${mockCounts.active} 個待辦事項`)
      expect(countElement.classes()).toContain('text-sm')
      expect(countElement.classes()).toContain('text-gray-600')
    })

    it('renders all filter buttons', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      // 3 filter buttons + 1 clear completed button (if completed > 0)
      expect(filterButtons.length).toBeGreaterThanOrEqual(3)

      const expectedFilters = [
        { label: '全部', testId: 'filter-all' },
        { label: '待完成', testId: 'filter-active' },
        { label: '已完成', testId: 'filter-completed' }
      ]

      expectedFilters.forEach((filter, index) => {
        const button = filterButtons[index]
        expect(button.props('label')).toBe(filter.label)
        expect(button.props('testId')).toBe(filter.testId)
      })
    })

    it('shows clear completed button when there are completed todos', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const clearButton = wrapper.find('[data-testid="clear-completed"]')
      expect(clearButton.exists()).toBe(true)
    })

    it('hides clear completed button when no completed todos', () => {
      const noCimpletedCounts = { ...mockCounts, completed: 0 }
      const wrapper = mount(TodoFilter, {
        props: {
          ...defaultProps,
          counts: noCimpletedCounts
        },
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const clearButton = wrapper.find('[data-testid="clear-completed"]')
      expect(clearButton.exists()).toBe(false)
    })
  })

  describe('Filter Button States', () => {
    it('sets active state for current filter', () => {
      const wrapper = mount(TodoFilter, {
        props: { ...defaultProps, filter: 'active' },
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      const activeButton = filterButtons.find(button => 
        button.props('testId') === 'filter-active'
      )

      expect(activeButton.props('active')).toBe(true)
    })

    it('sets inactive state for non-current filters', () => {
      const wrapper = mount(TodoFilter, {
        props: { ...defaultProps, filter: 'active' },
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      const allButton = filterButtons.find(button => 
        button.props('testId') === 'filter-all'
      )
      const completedButton = filterButtons.find(button => 
        button.props('testId') === 'filter-completed'
      )

      expect(allButton.props('active')).toBe(false)
      expect(completedButton.props('active')).toBe(false)
    })

    it('applies correct variants to filter buttons', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      
      const allButton = filterButtons.find(button => 
        button.props('testId') === 'filter-all'
      )
      const activeButton = filterButtons.find(button => 
        button.props('testId') === 'filter-active'
      )
      const completedButton = filterButtons.find(button => 
        button.props('testId') === 'filter-completed'
      )

      expect(allButton.props('variant')).toBe('primary')
      expect(activeButton.props('variant')).toBe('success')
      expect(completedButton.props('variant')).toBe('warning')
    })
  })

  describe('Events', () => {
    it('emits set-filter when filter button is clicked', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      const activeButton = filterButtons.find(button => 
        button.props('testId') === 'filter-active'
      )

      await activeButton.vm.$emit('click')

      expect(wrapper.emitted()).toHaveProperty('set-filter')
      expect(wrapper.emitted('set-filter')[0]).toEqual(['active'])
    })

    it('emits clear-completed when clear button is clicked', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const allButtons = wrapper.findAllComponents(MockMyButton)
      const clearButton = allButtons.find(button => 
        button.props('testId') === 'clear-completed'
      )
      
      expect(clearButton).toBeTruthy()
      await clearButton.vm.$emit('click')

      expect(wrapper.emitted()).toHaveProperty('clear-completed')
      expect(wrapper.emitted('clear-completed')).toHaveLength(1)
    })

    it('emits correct filter values for all filter buttons', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const filterButtons = wrapper.findAllComponents(MockMyButton)
      
      // Test all filter button
      const allButton = filterButtons.find(button => 
        button.props('testId') === 'filter-all'
      )
      await allButton.vm.$emit('click')

      // Test active filter button  
      const activeButton = filterButtons.find(button => 
        button.props('testId') === 'filter-active'
      )
      await activeButton.vm.$emit('click')

      // Test completed filter button
      const completedButton = filterButtons.find(button => 
        button.props('testId') === 'filter-completed'
      )
      await completedButton.vm.$emit('click')

      const setFilterEvents = wrapper.emitted('set-filter')
      expect(setFilterEvents).toHaveLength(3)
      expect(setFilterEvents[0]).toEqual(['all'])
      expect(setFilterEvents[1]).toEqual(['active'])
      expect(setFilterEvents[2]).toEqual(['completed'])
    })
  })

  describe('Props Validation', () => {
    it('requires filter prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoFilter, {
        props: { counts: mockCounts },
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      expect(consoleWarn).toHaveBeenCalled()
      consoleWarn.mockRestore()
    })

    it('requires counts prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      
      expect(() => {
        mount(TodoFilter, {
          props: { filter: 'all' },
          global: {
            components: {
              MyButton: MockMyButton
            }
          }
        })
      }).toThrow()

      consoleWarn.mockRestore()
      consoleError.mockRestore()
    })

    it('accepts valid props', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      expect(consoleWarn).not.toHaveBeenCalled()
      consoleWarn.mockRestore()
    })
  })

  describe('Clear Completed Button', () => {
    it('has correct props for clear completed button', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      const allButtons = wrapper.findAllComponents(MockMyButton)
      const clearButton = allButtons.find(button => 
        button.props('testId') === 'clear-completed'
      )
      
      expect(clearButton).toBeTruthy()
      expect(clearButton.props('label')).toBe('清除已完成項目')
      expect(clearButton.props('variant')).toBe('danger')
      expect(clearButton.props('customClass')).toBe('text-sm')
      expect(clearButton.props('testId')).toBe('clear-completed')
    })
  })

  describe('Integration with Real MyButton', () => {
    it('works with real MyButton component', () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps
      })

      const myButtons = wrapper.findAllComponents(MyButton)
      expect(myButtons.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('Reactivity', () => {
    it('updates active state when filter prop changes', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      // Initially 'all' filter should be active
      let filterButtons = wrapper.findAllComponents(MockMyButton)
      let allButton = filterButtons.find(button => 
        button.props('testId') === 'filter-all'
      )
      expect(allButton.props('active')).toBe(true)

      // Change filter to 'active'
      await wrapper.setProps({ filter: 'active' })

      filterButtons = wrapper.findAllComponents(MockMyButton)
      allButton = filterButtons.find(button => 
        button.props('testId') === 'filter-all'
      )
      const activeButton = filterButtons.find(button => 
        button.props('testId') === 'filter-active'
      )

      expect(allButton.props('active')).toBe(false)
      expect(activeButton.props('active')).toBe(true)
    })

    it('updates todo count when counts prop changes', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      expect(wrapper.find('[data-testid="todo-count"]').text()).toBe('3 個待辦事項')

      const newCounts = { ...mockCounts, active: 7 }
      await wrapper.setProps({ counts: newCounts })

      expect(wrapper.find('[data-testid="todo-count"]').text()).toBe('7 個待辦事項')
    })

    it('shows/hides clear completed button based on completed count', async () => {
      const wrapper = mount(TodoFilter, {
        props: defaultProps,
        global: {
          components: {
            MyButton: MockMyButton
          }
        }
      })

      expect(wrapper.find('[data-testid="clear-completed"]').exists()).toBe(true)

      const newCounts = { ...mockCounts, completed: 0 }
      await wrapper.setProps({ counts: newCounts })

      expect(wrapper.find('[data-testid="clear-completed"]').exists()).toBe(false)
    })
  })
})