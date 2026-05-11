// folder.js - 文件夹页面
Page({
  data: {
    folderId: null,
    folderName: '我的文件夹',
    showAddMenu: false,

    subFolders: [
      { id: 1, name: '语法', count: 5 },
      { id: 2, name: '阅读', count: 8 },
      { id: 3, name: '听力', count: 3 },
    ],

    notes: [
      { id: 1, title: '英语四级高频词汇', date: '今天', type: 'notes' },
      { id: 2, title: '长难句分析技巧', date: '昨天', type: 'notes' },
      { id: 3, title: '阅读理解错题集', date: '3天前', type: 'mistakes' },
      { id: 4, title: '写作模板汇总', date: '1周前', type: 'notes' },
    ]
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ folderId: id })
      this.loadFolder(id)
    }
  },

  loadFolder(id) {
    console.log('Load folder:', id)
  },

  onBack() { wx.navigateBack() },
  onShowAddMenu() { this.setData({ showAddMenu: true }) },
  onHideAddMenu() { this.setData({ showAddMenu: false }) },
  stopPropagation() {},

  onFolderTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/folder/folder?id=${id}` })
  },

  onNoteTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/note-detail/note-detail?id=${id}` })
  },

  onCreateNote() {
    this.onHideAddMenu()
    wx.navigateTo({ url: '/pages/editor/editor?type=note' })
  },

  onCreateFolder() {
    this.onHideAddMenu()
    wx.showModal({
      title: '新建文件夹',
      editable: true,
      placeholderText: '输入文件夹名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const subFolders = [...this.data.subFolders, { id: Date.now(), name: res.content, count: 0 }]
          this.setData({ subFolders })
          wx.showToast({ title: '创建成功', icon: 'success' })
        }
      }
    })
  },

  onImport() {
    this.onHideAddMenu()
    wx.chooseMessageFile({
      count: 1, type: 'file',
      success: () => wx.showToast({ title: '导入成功', icon: 'success' })
    })
  }
})
