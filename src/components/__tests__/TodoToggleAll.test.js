import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoToggleAll from '../TodoToggleAll.vue'

describe('TodoToggleAll', () => {
  const mockCounts = {
    total: 5,
    completed: 2,
    active: 3
  }

  const defaultProps = {
    allCompleted: false,
    counts: mockCounts
  }

  describe('Rendering', () => {
    it('renders toggle all container correctly', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const container = wrapper.find('.flex.items-center.mb-4.mt-2')
      expect(container.exists()).toBe(true)
    })

    it('renders toggle button with correct attributes', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.exists()).toBe(true)
      expect(button.element.tagName).toBe('BUTTON')
      expect(button.attributes('data-testid')).toBe('toggle-all')
    })

    it('has correct CSS classes', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.classes()).toContain('text-sm')
      expect(button.classes()).toContain('bg-blue-100')
      expect(button.classes()).toContain('text-blue-600')
      expect(button.classes()).toContain('hover:bg-blue-200')
      expect(button.classes()).toContain('hover:text-blue-800')
      expect(button.classes()).toContain('flex')
      expect(button.classes()).toContain('items-center')
      expect(button.classes()).toContain('px-3')
      expect(button.classes()).toContain('py-1')
      expect(button.classes()).toContain('rounded-md')
    })
  })

  describe('Button Text', () => {
    it('shows "標記全部完成" when not all completed', () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: false }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.text()).toContain('標記全部完成')
    })

    it('shows "取消全部完成" when all completed', () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: true }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.text()).toContain('取消全部完成')
    })

    it('displays correct count information', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.text()).toContain(`(${mockCounts.completed}/${mockCounts.total})`)
    })

    it('updates count display when counts prop changes', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      expect(wrapper.text()).toContain('(2/5)')

      const newCounts = { total: 8, completed: 5, active: 3 }
      await wrapper.setProps({ counts: newCounts })

      expect(wrapper.text()).toContain('(5/8)')
    })
  })

  describe('Events', () => {
    it('emits toggle-all with true when allCompleted is false', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: false }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      await button.trigger('click')

      expect(wrapper.emitted()).toHaveProperty('toggle-all')
      expect(wrapper.emitted('toggle-all')[0]).toEqual([true])
    })

    it('emits toggle-all with false when allCompleted is true', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: true }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      await button.trigger('click')

      expect(wrapper.emitted()).toHaveProperty('toggle-all')
      expect(wrapper.emitted('toggle-all')[0]).toEqual([false])
    })

    it('can be clicked multiple times', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: false }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      
      await button.trigger('click')
      await button.trigger('click')
      await button.trigger('click')

      expect(wrapper.emitted('toggle-all')).toHaveLength(3)
      expect(wrapper.emitted('toggle-all')[0]).toEqual([true])
      expect(wrapper.emitted('toggle-all')[1]).toEqual([true])
      expect(wrapper.emitted('toggle-all')[2]).toEqual([true])
    })
  })

  describe('Props Validation', () => {
    it('requires allCompleted prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoToggleAll, {
        props: { counts: mockCounts }
      })

      expect(consoleWarn).toHaveBeenCalled()
      consoleWarn.mockRestore()
    })

    it('requires counts prop', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      
      expect(() => {
        mount(TodoToggleAll, {
          props: { allCompleted: false }
        })
      }).toThrow()

      consoleWarn.mockRestore()
      consoleError.mockRestore()
    })

    it('accepts valid props', () => {
      const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      
      mount(TodoToggleAll, {
        props: defaultProps
      })

      expect(consoleWarn).not.toHaveBeenCalled()
      consoleWarn.mockRestore()
    })
  })

  describe('Reactivity', () => {
    it('updates button text when allCompleted prop changes', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: false }
      })

      expect(wrapper.text()).toContain('標記全部完成')

      await wrapper.setProps({ allCompleted: true })

      expect(wrapper.text()).toContain('取消全部完成')
    })

    it('updates count display when counts prop changes', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      expect(wrapper.text()).toContain('(2/5)')

      const newCounts = { total: 10, completed: 7, active: 3 }
      await wrapper.setProps({ counts: newCounts })

      expect(wrapper.text()).toContain('(7/10)')
    })

    it('emits correct value after prop changes', async () => {
      const wrapper = mount(TodoToggleAll, {
        props: { ...defaultProps, allCompleted: false }
      })

      const button = wrapper.find('[data-testid="toggle-all"]')

      // Initially allCompleted is false, clicking should emit true
      await button.trigger('click')
      expect(wrapper.emitted('toggle-all')[0]).toEqual([true])

      // Change allCompleted to true
      await wrapper.setProps({ allCompleted: true })
      
      // Now clicking should emit false
      await button.trigger('click')
      expect(wrapper.emitted('toggle-all')[1]).toEqual([false])
    })
  })

  describe('Edge Cases', () => {
    it('handles zero counts correctly', () => {
      const zeroCounts = { total: 0, completed: 0, active: 0 }
      const wrapper = mount(TodoToggleAll, {
        props: { allCompleted: false, counts: zeroCounts }
      })

      expect(wrapper.text()).toContain('(0/0)')
    })

    it('handles all completed state correctly', () => {
      const allCompletedCounts = { total: 3, completed: 3, active: 0 }
      const wrapper = mount(TodoToggleAll, {
        props: { allCompleted: true, counts: allCompletedCounts }
      })

      expect(wrapper.text()).toContain('(3/3)')
      expect(wrapper.text()).toContain('取消全部完成')
    })

    it('handles no completed state correctly', () => {
      const noCompletedCounts = { total: 5, completed: 0, active: 5 }
      const wrapper = mount(TodoToggleAll, {
        props: { allCompleted: false, counts: noCompletedCounts }
      })

      expect(wrapper.text()).toContain('(0/5)')
      expect(wrapper.text()).toContain('標記全部完成')
    })
  })

  describe('Accessibility', () => {
    it('is a button element', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.element.tagName).toBe('BUTTON')
    })

    it('has descriptive text content', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      const text = button.text()
      
      expect(text.length).toBeGreaterThan(0)
      expect(text).toMatch(/標記全部完成|取消全部完成/)
    })

    it('includes count information for screen readers', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      const button = wrapper.find('[data-testid="toggle-all"]')
      expect(button.text()).toContain(`${mockCounts.completed}/${mockCounts.total}`)
    })
  })

  describe('Component Structure', () => {
    it('has correct HTML structure', () => {
      const wrapper = mount(TodoToggleAll, {
        props: defaultProps
      })

      // Check outer div
      const container = wrapper.find('div')
      expect(container.exists()).toBe(true)

      // Check button inside div
      const button = container.find('button')
      expect(button.exists()).toBe(true)

      // Check spans inside button
      const spans = button.findAll('span')
      expect(spans).toHaveLength(2)
      expect(spans[0].classes()).toContain('mr-2')
      expect(spans[1].classes()).toContain('text-xs')
    })
  })
})