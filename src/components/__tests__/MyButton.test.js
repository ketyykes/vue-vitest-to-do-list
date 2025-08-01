import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyButton from '../MyButton.vue'

describe('MyButton', () => {
  describe('Props', () => {
    it('renders with default props', () => {
      const wrapper = mount(MyButton)
      
      expect(wrapper.text()).toBe('')
      expect(wrapper.classes()).toContain('bg-gray-200')
      expect(wrapper.classes()).toContain('text-gray-700')
      expect(wrapper.attributes('disabled')).toBeUndefined()
    })

    it('renders with label prop', () => {
      const wrapper = mount(MyButton, {
        props: {
          label: '測試按鈕'
        }
      })
      
      expect(wrapper.text()).toBe('測試按鈕')
    })

    it('applies correct variant classes', () => {
      const variants = [
        { variant: 'primary', active: true, expectedClasses: ['bg-blue-500', 'text-white'] },
        { variant: 'secondary', active: false, expectedClasses: ['bg-gray-200', 'text-gray-700'] },
        { variant: 'success', active: true, expectedClasses: ['bg-green-500', 'text-white'] },
        { variant: 'danger', active: true, expectedClasses: ['bg-red-500', 'text-white'] },
        { variant: 'warning', active: true, expectedClasses: ['bg-purple-500', 'text-white'] }
      ]

      variants.forEach(({ variant, active, expectedClasses }) => {
        const wrapper = mount(MyButton, {
          props: { variant, active }
        })
        
        expectedClasses.forEach(className => {
          expect(wrapper.classes()).toContain(className)
        })
      })
    })

    it('applies active state correctly', () => {
      const wrapper = mount(MyButton, {
        props: {
          variant: 'primary',
          active: true
        }
      })
      
      expect(wrapper.classes()).toContain('bg-blue-500')
      expect(wrapper.classes()).toContain('text-white')
    })

    it('applies inactive state correctly', () => {
      const wrapper = mount(MyButton, {
        props: {
          variant: 'primary',
          active: false
        }
      })
      
      expect(wrapper.classes()).toContain('bg-gray-200')
      expect(wrapper.classes()).toContain('text-gray-700')
    })

    it('applies custom class', () => {
      const wrapper = mount(MyButton, {
        props: {
          customClass: 'custom-test-class'
        }
      })
      
      expect(wrapper.classes()).toContain('custom-test-class')
    })

    it('sets testId as data-testid attribute', () => {
      const wrapper = mount(MyButton, {
        props: {
          testId: 'test-button'
        }
      })
      
      expect(wrapper.attributes('data-testid')).toBe('test-button')
    })

    it('applies disabled attribute', () => {
      const wrapper = mount(MyButton, {
        props: {
          disabled: true
        }
      })
      
      expect(wrapper.attributes('disabled')).toBe('')
    })
  })

  describe('Events', () => {
    it('emits click event when clicked', async () => {
      const wrapper = mount(MyButton)
      
      await wrapper.trigger('click')
      
      expect(wrapper.emitted()).toHaveProperty('click')
      expect(wrapper.emitted('click')).toHaveLength(1)
    })

    it('button is disabled when disabled prop is true', async () => {
      const wrapper = mount(MyButton, {
        props: {
          disabled: true
        }
      })
      
      const button = wrapper.find('button')
      expect(button.attributes('disabled')).toBe('')
      
      // Note: In jsdom, disabled buttons can still trigger events
      // This test just verifies the disabled attribute is present
    })
  })

  describe('Slots', () => {
    it('renders slot content over label prop', () => {
      const wrapper = mount(MyButton, {
        props: {
          label: 'Label Text'
        },
        slots: {
          default: '插槽內容'
        }
      })
      
      expect(wrapper.text()).toBe('插槽內容')
      expect(wrapper.text()).not.toBe('Label Text')
    })

    it('renders label when no slot provided', () => {
      const wrapper = mount(MyButton, {
        props: {
          label: 'Label Text'
        }
      })
      
      expect(wrapper.text()).toBe('Label Text')
    })
  })

  describe('Computed Properties', () => {
    it('includes base classes', () => {
      const wrapper = mount(MyButton)
      
      expect(wrapper.classes()).toContain('px-3')
      expect(wrapper.classes()).toContain('py-1')
      expect(wrapper.classes()).toContain('rounded')
      expect(wrapper.classes()).toContain('text-sm')
    })

    it('combines all class types correctly', () => {
      const wrapper = mount(MyButton, {
        props: {
          variant: 'primary',
          active: true,
          customClass: 'extra-class'
        }
      })
      
      // Base classes
      expect(wrapper.classes()).toContain('px-3')
      expect(wrapper.classes()).toContain('py-1')
      expect(wrapper.classes()).toContain('rounded')
      expect(wrapper.classes()).toContain('text-sm')
      
      // Variant classes (active)
      expect(wrapper.classes()).toContain('bg-blue-500')
      expect(wrapper.classes()).toContain('text-white')
      
      // Custom class
      expect(wrapper.classes()).toContain('extra-class')
    })
  })
})