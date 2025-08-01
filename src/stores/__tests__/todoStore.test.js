import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useTodoStore } from '../todoStore'

describe('Todo Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('初始狀態', () => {
    it('應該有正確的初始狀態', () => {
      const store = useTodoStore()

      expect(store.todos).toEqual([])
      expect(store.filter).toBe('all')
      expect(store.filteredTodos).toEqual([])
      expect(store.counts).toEqual({
        total: 0,
        completed: 0,
        active: 0,
      })
      expect(store.allCompleted).toBe(false)
    })
  })

  describe('addTodo', () => {
    it('應該能新增待辦事項', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now').mockReturnValue(1234567890)
      
      store.addTodo('測試待辦事項')

      expect(store.todos).toHaveLength(1)
      expect(store.todos[0]).toEqual({
        id: '1234567890',
        title: '測試待辦事項',
        completed: false,
        createdAt: expect.any(Date),
      })
    })

    it('應該忽略空字符串', () => {
      const store = useTodoStore()
      
      store.addTodo('')
      store.addTodo('   ')

      expect(store.todos).toHaveLength(0)
    })

    it('應該修剪空格', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now').mockReturnValue(1234567890)
      
      store.addTodo('  測試待辦事項  ')

      expect(store.todos[0].title).toBe('測試待辦事項')
    })
  })

  describe('removeTodo', () => {
    it('應該能刪除存在的待辦事項', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now').mockReturnValue(1234567890)
      
      store.addTodo('測試待辦事項')
      expect(store.todos).toHaveLength(1)

      store.removeTodo('1234567890')
      expect(store.todos).toHaveLength(0)
    })

    it('應該忽略不存在的 ID', () => {
      const store = useTodoStore()
      
      store.addTodo('測試待辦事項')
      const originalLength = store.todos.length

      store.removeTodo('不存在的ID')
      expect(store.todos).toHaveLength(originalLength)
    })
  })

  describe('updateTodo', () => {
    it('應該能更新存在的待辦事項', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now').mockReturnValue(1234567890)
      
      store.addTodo('原始標題')
      
      store.updateTodo('1234567890', { title: '更新的標題' })

      expect(store.todos[0].title).toBe('更新的標題')
    })

    it('應該忽略不存在的 ID', () => {
      const store = useTodoStore()
      
      store.addTodo('測試待辦事項')
      const originalTodo = { ...store.todos[0] }

      store.updateTodo('不存在的ID', { title: '新標題' })
      expect(store.todos[0]).toEqual(originalTodo)
    })
  })

  describe('toggleTodo', () => {
    it('應該能切換待辦事項的完成狀態', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now').mockReturnValue(1234567890)
      
      store.addTodo('測試待辦事項')
      expect(store.todos[0].completed).toBe(false)

      store.toggleTodo('1234567890')
      expect(store.todos[0].completed).toBe(true)

      store.toggleTodo('1234567890')
      expect(store.todos[0].completed).toBe(false)
    })

    it('應該忽略不存在的 ID', () => {
      const store = useTodoStore()
      
      store.addTodo('測試待辦事項')
      const originalCompleted = store.todos[0].completed

      store.toggleTodo('不存在的ID')
      expect(store.todos[0].completed).toBe(originalCompleted)
    })
  })

  describe('toggleAllTodos', () => {
    it('應該能將所有待辦事項設為完成', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now')
        .mockReturnValueOnce(1)
        .mockReturnValueOnce(2)
        .mockReturnValueOnce(3)
      
      store.addTodo('待辦事項 1')
      store.addTodo('待辦事項 2')
      store.addTodo('待辦事項 3')

      store.toggleAllTodos(true)

      expect(store.todos.every(todo => todo.completed)).toBe(true)
    })

    it('應該能將所有待辦事項設為未完成', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now')
        .mockReturnValueOnce(1)
        .mockReturnValueOnce(2)
      
      store.addTodo('待辦事項 1')
      store.addTodo('待辦事項 2')
      
      store.toggleAllTodos(true)
      store.toggleAllTodos(false)

      expect(store.todos.every(todo => !todo.completed)).toBe(true)
    })
  })

  describe('clearCompleted', () => {
    it('應該能清除所有已完成的待辦事項', () => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now')
        .mockReturnValueOnce(1)
        .mockReturnValueOnce(2)
        .mockReturnValueOnce(3)
      
      store.addTodo('待辦事項 1')
      store.addTodo('待辦事項 2')
      store.addTodo('待辦事項 3')
      
      store.toggleTodo('1')
      store.toggleTodo('3')

      expect(store.todos).toHaveLength(3)
      expect(store.todos.filter(todo => todo.completed)).toHaveLength(2)

      store.clearCompleted()

      expect(store.todos).toHaveLength(1)
      expect(store.todos[0].id).toBe('2')
    })

    it('在沒有已完成項目時不應該有任何變化', () => {
      const store = useTodoStore()
      
      store.addTodo('待辦事項 1')
      store.addTodo('待辦事項 2')

      const originalLength = store.todos.length
      store.clearCompleted()

      expect(store.todos).toHaveLength(originalLength)
    })
  })

  describe('setFilter', () => {
    it('應該能設置過濾條件', () => {
      const store = useTodoStore()

      expect(store.filter).toBe('all')

      store.setFilter('active')
      expect(store.filter).toBe('active')

      store.setFilter('completed')
      expect(store.filter).toBe('completed')

      store.setFilter('all')
      expect(store.filter).toBe('all')
    })
  })

  describe('computed properties', () => {
    beforeEach(() => {
      const store = useTodoStore()
      
      vi.spyOn(Date, 'now')
        .mockReturnValueOnce(1)
        .mockReturnValueOnce(2)
        .mockReturnValueOnce(3)
      
      store.addTodo('待辦事項 1')
      store.addTodo('待辦事項 2')
      store.addTodo('待辦事項 3')
      
      store.toggleTodo('1')
      store.toggleTodo('2')
    })

    describe('filteredTodos', () => {
      it('應該在 filter 為 "all" 時返回所有待辦事項', () => {
        const store = useTodoStore()
        
        store.setFilter('all')
        expect(store.filteredTodos).toHaveLength(3)
      })

      it('應該在 filter 為 "active" 時只返回未完成的待辦事項', () => {
        const store = useTodoStore()
        
        store.setFilter('active')
        expect(store.filteredTodos).toHaveLength(1)
        expect(store.filteredTodos[0].completed).toBe(false)
      })

      it('應該在 filter 為 "completed" 時只返回已完成的待辦事項', () => {
        const store = useTodoStore()
        
        store.setFilter('completed')
        expect(store.filteredTodos).toHaveLength(2)
        expect(store.filteredTodos.every(todo => todo.completed)).toBe(true)
      })
    })

    describe('counts', () => {
      it('應該正確計算各種數量', () => {
        const store = useTodoStore()

        expect(store.counts).toEqual({
          total: 3,
          completed: 2,
          active: 1,
        })
      })
    })

    describe('allCompleted', () => {
      it('應該在所有待辦事項都完成時返回 true', () => {
        const store = useTodoStore()
        
        store.toggleTodo('3')
        expect(store.allCompleted).toBe(true)
      })

      it('應該在有未完成待辦事項時返回 false', () => {
        const store = useTodoStore()
        
        expect(store.allCompleted).toBe(false)
      })

      it('應該在沒有待辦事項時返回 false', () => {
        const store = useTodoStore()
        
        store.todos.splice(0)
        expect(store.allCompleted).toBe(false)
      })
    })
  })
})