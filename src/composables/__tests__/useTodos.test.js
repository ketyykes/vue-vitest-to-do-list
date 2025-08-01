import { beforeEach, describe, expect, it } from 'vitest'

import { useTodos } from '../useTodos'

describe('useTodos', () => {
  let todoComposable

  beforeEach(() => {
    todoComposable = useTodos()
  })

  describe('初始狀態', () => {
    it('應該初始化空的 todos 陣列', () => {
      expect(todoComposable.todos.value).toEqual([])
    })

    it('應該初始化 filter 為 all', () => {
      expect(todoComposable.filter.value).toBe('all')
    })

    it('應該計算正確的初始 counts', () => {
      expect(todoComposable.counts.value).toEqual({
        total: 0,
        completed: 0,
        active: 0,
      })
    })

    it('當沒有 todos 時，allCompleted 應該為 false', () => {
      expect(todoComposable.allCompleted.value).toBe(false)
    })
  })

  describe('addTodo', () => {
    it('應該新增一個 todo', () => {
      todoComposable.addTodo('測試待辦事項')

      expect(todoComposable.todos.value).toHaveLength(1)
      expect(todoComposable.todos.value[0]).toMatchObject({
        title: '測試待辦事項',
        completed: false,
      })
      expect(todoComposable.todos.value[0].id).toBeDefined()
      expect(todoComposable.todos.value[0].createdAt).toBeInstanceOf(Date)
    })

    it('應該去除標題前後空白', () => {
      todoComposable.addTodo('  測試  ')

      expect(todoComposable.todos.value[0].title).toBe('測試')
    })

    it('不應該新增空的 title', () => {
      todoComposable.addTodo('')
      todoComposable.addTodo('   ')

      expect(todoComposable.todos.value).toHaveLength(0)
    })

    it('每個 todo 應該有唯一的 id', () => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')

      const ids = todoComposable.todos.value.map((todo) => todo.id)
      expect(new Set(ids)).toHaveLength(2)
    })
  })

  describe('removeTodo', () => {
    beforeEach(() => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
    })

    it('應該移除指定的 todo', () => {
      const todoId = todoComposable.todos.value[0].id

      todoComposable.removeTodo(todoId)

      expect(todoComposable.todos.value).toHaveLength(1)
      expect(todoComposable.todos.value[0].title).toBe('Todo 2')
    })

    it('當 ID 不存在時不應該出錯', () => {
      expect(() => {
        todoComposable.removeTodo('不存在的 ID')
      }).not.toThrow()

      expect(todoComposable.todos.value).toHaveLength(2)
    })
  })

  describe('updateTodo', () => {
    beforeEach(() => {
      todoComposable.addTodo('原標題')
    })

    it('應該更新指定 todo 的資料', () => {
      const todoId = todoComposable.todos.value[0].id

      todoComposable.updateTodo(todoId, { title: '新標題', completed: true })

      expect(todoComposable.todos.value[0]).toMatchObject({
        title: '新標題',
        completed: true,
      })
    })

    it('當 ID 不存在時不應該出錯', () => {
      expect(() => {
        todoComposable.updateTodo('不存在的 ID', { title: '新標題' })
      }).not.toThrow()
    })
  })

  describe('toggleTodo', () => {
    beforeEach(() => {
      todoComposable.addTodo('測試 todo')
    })

    it('應該切換 todo 的完成狀態', () => {
      const todoId = todoComposable.todos.value[0].id

      expect(todoComposable.todos.value[0].completed).toBe(false)

      todoComposable.toggleTodo(todoId)
      expect(todoComposable.todos.value[0].completed).toBe(true)

      todoComposable.toggleTodo(todoId)
      expect(todoComposable.todos.value[0].completed).toBe(false)
    })
  })

  describe('toggleAllTodos', () => {
    beforeEach(() => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
      todoComposable.addTodo('Todo 3')
    })

    it('應該將所有 todos 設為完成', () => {
      todoComposable.toggleAllTodos(true)

      todoComposable.todos.value.forEach((todo) => {
        expect(todo.completed).toBe(true)
      })
    })

    it('應該將所有 todos 設為未完成', () => {
      // 先全部完成
      todoComposable.toggleAllTodos(true)
      // 再全部未完成
      todoComposable.toggleAllTodos(false)

      todoComposable.todos.value.forEach((todo) => {
        expect(todo.completed).toBe(false)
      })
    })
  })

  describe('clearCompleted', () => {
    beforeEach(() => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
      todoComposable.addTodo('Todo 3')
      // 完成第一個和第三個
      todoComposable.toggleTodo(todoComposable.todos.value[0].id)
      todoComposable.toggleTodo(todoComposable.todos.value[2].id)
    })

    it('應該移除所有已完成的 todos', () => {
      todoComposable.clearCompleted()

      expect(todoComposable.todos.value).toHaveLength(1)
      expect(todoComposable.todos.value[0].title).toBe('Todo 2')
      expect(todoComposable.todos.value[0].completed).toBe(false)
    })
  })

  describe('setFilter', () => {
    it('應該設置過濾器', () => {
      todoComposable.setFilter('completed')
      expect(todoComposable.filter.value).toBe('completed')

      todoComposable.setFilter('active')
      expect(todoComposable.filter.value).toBe('active')
    })
  })

  describe('filteredTodos', () => {
    beforeEach(() => {
      todoComposable.addTodo('Active Todo')
      todoComposable.addTodo('Completed Todo')
      todoComposable.toggleTodo(todoComposable.todos.value[1].id)
    })

    it('all filter 應該返回所有 todos', () => {
      todoComposable.setFilter('all')
      expect(todoComposable.filteredTodos.value).toHaveLength(2)
    })

    it('active filter 應該只返回未完成的 todos', () => {
      todoComposable.setFilter('active')
      expect(todoComposable.filteredTodos.value).toHaveLength(1)
      expect(todoComposable.filteredTodos.value[0].title).toBe('Active Todo')
    })

    it('completed filter 應該只返回已完成的 todos', () => {
      todoComposable.setFilter('completed')
      expect(todoComposable.filteredTodos.value).toHaveLength(1)
      expect(todoComposable.filteredTodos.value[0].title).toBe('Completed Todo')
    })
  })

  describe('counts 計算屬性', () => {
    beforeEach(() => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
      todoComposable.addTodo('Todo 3')
      todoComposable.toggleTodo(todoComposable.todos.value[0].id)
    })

    it('應該正確計算總數、已完成數和待完成數', () => {
      expect(todoComposable.counts.value).toEqual({
        total: 3,
        completed: 1,
        active: 2,
      })
    })
  })

  describe('allCompleted 計算屬性', () => {
    it('當所有 todos 都完成時應該為 true', () => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
      todoComposable.toggleAllTodos(true)

      expect(todoComposable.allCompleted.value).toBe(true)
    })

    it('當有未完成的 todos 時應該為 false', () => {
      todoComposable.addTodo('Todo 1')
      todoComposable.addTodo('Todo 2')
      todoComposable.toggleTodo(todoComposable.todos.value[0].id)

      expect(todoComposable.allCompleted.value).toBe(false)
    })

    it('當沒有 todos 時應該為 false', () => {
      expect(todoComposable.allCompleted.value).toBe(false)
    })
  })
})
