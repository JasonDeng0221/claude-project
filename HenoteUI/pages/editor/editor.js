// editor.js - 极简编辑器
Page({
  data: {
    noteId: null,
    noteTitle: '',
    noteType: 'notes',
    noteTypeLabel: '笔记',
    currentDate: '',
    editorCtx: null,
  },

  onLoad(options) {
    const { id, type } = options
    if (id) this.setData({ noteId: id })
    if (type === 'mistakes') {
      this.setData({ noteType: 'mistakes', noteTypeLabel: '错题' })
    }
    this.setCurrentDate()
  },

  setCurrentDate() {
    const now = new Date()
    this.setData({ currentDate: `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日` })
  },

  onEditorReady() {
    const that = this
    wx.createSelectorQuery().select('#editor').context(function (res) {
      that.editorCtx = res.context
    }).exec()
  },

  onTitleInput(e) {
    this.setData({ noteTitle: e.detail.value })
  },

  onSelectType() {
    wx.showActionSheet({
      itemList: ['笔记', '错题'],
      success: (res) => {
        this.setData({
          noteType: res.tapIndex === 0 ? 'notes' : 'mistakes',
          noteTypeLabel: res.tapIndex === 0 ? '笔记' : '错题'
        })
      }
    })
  },

  onSave() {
    if (this.editorCtx) {
      this.editorCtx.getContents({
        success: (res) => {
          console.log('Save:', { id: this.data.noteId, title: this.data.noteTitle, content: res.html })
          wx.showToast({ title: '保存成功', icon: 'success' })
          setTimeout(() => wx.navigateBack(), 1200)
        }
      })
    } else {
      wx.showToast({ title: '保存成功', icon: 'success' })
      setTimeout(() => wx.navigateBack(), 1200)
    }
  },

  onBack() {
    wx.navigateBack()
  },

  onStatusChange(e) {
    // editor status change
  }
})
