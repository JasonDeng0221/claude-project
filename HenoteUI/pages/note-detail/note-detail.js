// note-detail.js - 笔记详情
Page({
  data: {
    noteId: null,
    sidebarVisible: false,
    currentSection: 0,

    outline: ['题目描述', '错误解答', '正确解法', '知识点总结', '相关练习'],

    note: {
      id: 1,
      title: '高等数学 - 极限与连续',
      type: 'mistakes',
      typeLabel: '错题',
      date: '2024年4月23日',
      tags: ['高等数学', '极限', '考研'],
      sections: [
        { id: 1, title: '题目描述', content: '求极限：lim(x→0) (sinx - x) / x³' },
        {
          id: 2, title: '错误解答',
          content: '直接代入x=0，得(0-0)/0 = 0/0，无法确定。使用洛必达法则...',
          mistake: '对分子分母同时求导得到lim(x→0) (cosx-1)/3x² = 0/0，继续洛必达得到lim(x→0) (-sinx)/6x = 0。这是错误的！'
        },
        {
          id: 3, title: '正确解法',
          content: '使用泰勒展开：sinx = x - x³/6 + o(x³)\n因此 sinx - x = -x³/6 + o(x³)\nlim(x→0) (sinx-x)/x³ = -1/6',
          correct: '答案：-1/6\n关键点：对于含三角函数的极限，泰勒展开往往比洛必达更高效。'
        },
        { id: 4, title: '知识点总结', content: '1. 泰勒展开是处理极限问题的利器\n2. 熟记sinx、cosx、eˣ的展开式\n3. 洛必达求导次数较多时考虑泰勒展开' }
      ]
    }
  },

  onLoad(options) {
    const { id } = options
    if (id) {
      this.setData({ noteId: id })
      this.loadNote(id)
    }
  },

  loadNote(id) {
    console.log('Load note:', id)
  },

  onToggleSidebar() {
    this.setData({ sidebarVisible: !this.data.sidebarVisible })
  },

  onHideSidebar() {
    this.setData({ sidebarVisible: false })
  },

  onSectionTap(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ currentSection: index, sidebarVisible: false })
  },

  onBack() {
    wx.navigateBack()
  },

  onEdit() {
    wx.navigateTo({ url: `/pages/editor/editor?id=${this.data.noteId}&mode=edit` })
  },

  onMore() {
    wx.showActionSheet({
      itemList: ['分享', '导出PDF', '删除'],
      success: (res) => {
        if (res.tapIndex === 2) {
          wx.showModal({
            title: '删除笔记',
            content: '确定要删除这篇笔记吗？',
            success: (r) => {
              if (r.confirm) {
                wx.showToast({ title: '已移至废纸篓', icon: 'success' })
              }
            }
          })
        } else {
          wx.showToast({ title: '功能开发中', icon: 'none' })
        }
      }
    })
  }
})
