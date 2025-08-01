import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useTodoEdit } from '../useTodoEdit'

describe('useTodoEdit', () => {
  let editComposable

  beforeEach(() => {
    editComposable = useTodoEdit()
  })

  describe('初始狀態', () => {
    it('應該初始化為非編輯狀態', () => {
      expect(editComposable.isEditing.value).toBe(false)
    })

    it('應該初始化空的 editText', () => {
      expect(editComposable.editText.value).toBe('')
    })

    it('應該能設置初始文字', () => {
      const editWithInitial = useTodoEdit('初始文字')
      expect(editWithInitial.editText.value).toBe('初始文字')
    })
  })

  describe('startEditing', () => {
    it('應該進入編輯模式並設置編輯文字', () => {
      editComposable.startEditing('要編輯的文字')

      expect(editComposable.isEditing.value).toBe(true)
      expect(editComposable.editText.value).toBe('要編輯的文字')
    })

    it('應該更新 editText 即使已經在編輯模式', () => {
      editComposable.startEditing('第一次')
      editComposable.startEditing('第二次')

      expect(editComposable.isEditing.value).toBe(true)
      expect(editComposable.editText.value).toBe('第二次')
    })
  })

  describe('saveEdit', () => {
    it('應該調用 onSave 回調並離開編輯模式', () => {
      const onSave = vi.fn()
      editComposable.startEditing('測試文字')

      const result = editComposable.saveEdit(onSave)

      expect(onSave).toHaveBeenCalledWith('測試文字')
      expect(editComposable.isEditing.value).toBe(false)
      expect(result).toBe(true)
    })

    it('應該去除文字前後空白', () => {
      const onSave = vi.fn()
      editComposable.startEditing('  測試文字  ')

      editComposable.saveEdit(onSave)

      expect(onSave).toHaveBeenCalledWith('測試文字')
    })

    it('當文字為空時應該取消編輯並返回 false', () => {
      const onSave = vi.fn()
      editComposable.startEditing('')

      const result = editComposable.saveEdit(onSave)

      expect(onSave).not.toHaveBeenCalled()
      expect(editComposable.isEditing.value).toBe(false)
      expect(result).toBe(false)
    })

    it('當文字只有空白時應該取消編輯並返回 false', () => {
      const onSave = vi.fn()
      editComposable.startEditing('   ')

      const result = editComposable.saveEdit(onSave)

      expect(onSave).not.toHaveBeenCalled()
      expect(editComposable.isEditing.value).toBe(false)
      expect(result).toBe(false)
    })

    it('沒有提供 onSave 回調時不應該出錯', () => {
      editComposable.startEditing('測試文字')

      expect(() => {
        editComposable.saveEdit()
      }).not.toThrow()

      expect(editComposable.isEditing.value).toBe(false)
    })

    it('onSave 不是函數時不應該出錯', () => {
      editComposable.startEditing('測試文字')

      expect(() => {
        editComposable.saveEdit('不是函數')
      }).not.toThrow()

      expect(editComposable.isEditing.value).toBe(false)
    })
  })

  describe('cancelEdit', () => {
    it('應該離開編輯模式並恢復原始文字', () => {
      editComposable.startEditing('修改後的文字')
      editComposable.cancelEdit('原始文字')

      expect(editComposable.isEditing.value).toBe(false)
      expect(editComposable.editText.value).toBe('原始文字')
    })

    it('沒有提供原始文字時應該設為空字串', () => {
      editComposable.startEditing('一些文字')
      editComposable.cancelEdit()

      expect(editComposable.isEditing.value).toBe(false)
      expect(editComposable.editText.value).toBe('')
    })
  })

  describe('resetEdit', () => {
    it('應該重置所有狀態', () => {
      editComposable.startEditing('一些文字')
      editComposable.resetEdit()

      expect(editComposable.isEditing.value).toBe(false)
      expect(editComposable.editText.value).toBe('')
    })
  })

  describe('整合測試', () => {
    it('應該支持完整的編輯流程', () => {
      const onSave = vi.fn()

      // 開始編輯
      editComposable.startEditing('原始文字')
      expect(editComposable.isEditing.value).toBe(true)
      expect(editComposable.editText.value).toBe('原始文字')

      // 修改文字
      editComposable.editText.value = '修改後的文字'

      // 保存編輯
      const result = editComposable.saveEdit(onSave)

      expect(result).toBe(true)
      expect(onSave).toHaveBeenCalledWith('修改後的文字')
      expect(editComposable.isEditing.value).toBe(false)
    })

    it('應該支持取消編輯流程', () => {
      editComposable.startEditing('原始文字')
      editComposable.editText.value = '修改後的文字'

      editComposable.cancelEdit('原始文字')

      expect(editComposable.isEditing.value).toBe(false)
      expect(editComposable.editText.value).toBe('原始文字')
    })
  })
})
