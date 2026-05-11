// index.js - HEnote 主页
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    userInfo: { avatarUrl: defaultAvatarUrl, nickName: '' },
    sidebarMode: 'nav',       // nav | inline
    inlinePage: 'notes',      // notes | resources | settings | profile
    currentNav: 'mistakes',
    filesExpanded: false,
    isDarkMode: false,

    // tabs
    tabs: [],
    activeTab: 0,

    // counts
    notesCount: { mistakes: 4 },
    trashCount: 2,

    // folders
    folders: [
      { id: 1, name: '英语学习', count: 5 },
      { id: 2, name: '专业课', count: 8 },
      { id: 3, name: '考试资料', count: 3 },
    ],
    currentFolder: null,
    folderNotes: [],

    // notes
    notes: [
      { id: 1, title: '高等数学 - 极限与连续', content: '极限的四则运算、两个重要极限...', date: '今天', type: 'mistakes', typeLabel: '错题' },
      { id: 2, title: '英语四级词汇笔记', content: 'abandon 放弃 | ability 能力...', date: '今天', type: 'notes', typeLabel: '笔记' },
      { id: 3, title: '线性代数 - 矩阵运算', content: '矩阵的加法、乘法、转置...', date: '昨天', type: 'mistakes', typeLabel: '错题' },
      { id: 4, title: 'Python学习笔记', content: '列表推导式、字典推导式...', date: '昨天', type: 'notes', typeLabel: '笔记' },
      { id: 5, title: '数据结构 - 二叉树', content: '前序遍历、中序遍历...', date: '3天前', type: 'mistakes', typeLabel: '错题' },
      { id: 6, title: '计算机网络复习', content: 'OSI七层模型、TCP/IP...', date: '3天前', type: 'notes', typeLabel: '笔记' },
    ],

    // trash
    trashItems: [
      { id: 101, title: '已删除的笔记', type: 'notes', deletedDate: '今天' },
      { id: 102, title: '已删除的错题', type: 'mistakes', deletedDate: '昨天' },
    ],

    // resources
    exams: [
      { name: '英语四六级' }, { name: '研究生考试' }, { name: '公务员考试' },
      { name: '英语专四专八' }, { name: '教师资格证' }, { name: '高考真题' },
    ],
    selectedExam: '英语四六级',
    rawResources: [
      { id: 1, examName: '英语四六级', year: '2024', title: '2024年6月英语四级真题第（三）套', isRealExam: true, isDownloaded: true },
      { id: 2, examName: '英语四六级', year: '2024', title: '2024年6月英语四级真题第（二）套（含听力）', isRealExam: true, isDownloaded: true },
      { id: 3, examName: '英语四六级', year: '2024', title: '2024年6月英语四级真题第（一）套（含听力）', isRealExam: true, isDownloaded: true },
      { id: 4, examName: '英语四六级', year: '2023', title: '2023年12月英语六级真题第（三）套', isRealExam: true, isDownloaded: false },
      { id: 5, examName: '英语四六级', year: '2023', title: '2023年12月英语六级真题第（二）套（含听力）', isRealExam: true, isDownloaded: false },
      { id: 6, examName: '英语四六级', year: '2023', title: '2023年12月英语六级真题第（一）套（含听力）', isRealExam: true, isDownloaded: false },
      { id: 7, examName: '英语四六级', year: '2023', title: '2023年12月英语四级真题第（三）套', isRealExam: true, isDownloaded: false },
    ],
    groupedResources: [],

    // note detail
    currentNote: { id: null, title: '', type: 'notes', typeLabel: '笔记', date: '', tags: [], sections: [] },
    handwriteMode: false,

    // AI
    aiPanelVisible: false,

    // add modal
    showAddMenu: false,
    addStep: 0,
    addType: '',
  },

  get navTitle() {
    const map = { mistakes: '错题本', resources: '资料中心', files: '文件', trash: '废纸篓' }
    return map[this.data.currentNav] || 'Henote'
  },

  onLoad() {
    this.loadUserInfo()
    this.filterResources()
  },

  onResize() {
    wx.getSystemInfoSync()
  },

  loadUserInfo() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) this.setData({ userInfo })
  },

  // ===== 侧边栏导航 =====
  onNavChange(e) {
    const nav = e.currentTarget.dataset.nav
    if (nav === 'resources' && this.data.currentNav === 'note-detail') {
      // 在笔记详情中，侧边栏切换到内联资料中心
      this.setData({ sidebarMode: 'inline', inlinePage: 'resources' })
      return
    }
    // 主页模式：正常切换列表
    this.setData({ currentNav: nav, filesExpanded: false, sidebarMode: 'nav' })
  },

  onToggleFilesMenu() {
    this.setData({ filesExpanded: !this.data.filesExpanded })
  },

  // ===== 笔记详情 =====
  onNoteTap(e) {
    const id = e.currentTarget.dataset.id
    const note = this.data.notes.find(n => n.id === id)
    if (note) this.openNoteDetail(note)
  },

  openNoteDetail(note) {
    const fullNote = {
      ...note,
      date: '2024年4月23日',
      tags: note.type === 'mistakes' ? ['高等数学', '极限', '考研'] : ['英语', '词汇'],
      sections: note.type === 'mistakes' ? [
        { id: 1, title: '一、题目描述', content: '求极限：lim(x→0) (sinx - x) / x³' },
        { id: 2, title: '二、错误解答', content: '直接代入x=0...', mistake: '对分子分母同时求导得到lim(x→0)(cosx-1)/3x²=0/0，继续洛必达得到lim(x→0)(-sinx)/6x=0。这是错误的！' },
        { id: 3, title: '三、正确解法', content: '使用泰勒展开：sinx=x-x³/6+o(x³)，因此sinx-x=-x³/6+o(x³)，lim(x→0)(sinx-x)/x³=-1/6', correct: '答案：-1/6。关键点：对于含三角函数的极限，泰勒展开往往比洛必达更高效。' },
        { id: 4, title: '四、知识点总结', content: '1. 泰勒展开是处理极限问题的利器\n2. 熟记常见展开式：sinx, cosx, eˣ, ln(1+x)\n3. 洛必达求导次数较多时考虑泰勒展开' }
      ] : [
        { id: 1, title: '核心内容', content: note.content }
      ]
    }

    this.addNoteTab(note)
    this.setData({
      currentNav: 'note-detail',
      currentNote: fullNote,
      sidebarMode: 'inline',
      inlinePage: 'notes',
      aiPanelVisible: false,
      handwriteMode: false
    })
  },

  addNoteTab(note) {
    const tabId = `note-${note.id}`
    const existingIdx = this.data.tabs.findIndex(t => t.id === tabId)
    if (existingIdx >= 0) {
      this.setData({ activeTab: existingIdx })
      return
    }
    const newTab = {
      id: tabId,
      title: note.title.length > 12 ? note.title.substring(0, 12) + '...' : note.title,
      type: note.type,
      noteId: note.id
    }
    let tabs = [...this.data.tabs, newTab]
    if (tabs.length > 10) tabs.shift()
    this.setData({ tabs, activeTab: tabs.length - 1 })
  },

  onTabChange(e) {
    const index = e.currentTarget.dataset.index
    const tab = this.data.tabs[index]
    const note = this.data.notes.find(n => n.id === tab.noteId)
    if (note) {
      this.openNoteDetail(note)
      this.setData({ activeTab: index })
    }
  },

  onTabClose(e) {
    const index = e.currentTarget.dataset.index
    let tabs = [...this.data.tabs]
    tabs.splice(index, 1)
    if (tabs.length === 0) {
      this.onBackToList()
    } else {
      let activeTab = this.data.activeTab
      if (activeTab >= tabs.length) activeTab = tabs.length - 1
      this.setData({ tabs, activeTab })
    }
  },

  onBackToList() {
    this.setData({
      currentNav: 'mistakes',
      tabs: [],
      sidebarMode: 'nav',
      aiPanelVisible: false,
      handwriteMode: false
    })
  },

  // 侧边栏内联模式：切换笔记
  onSwitchNote(e) {
    const id = e.currentTarget.dataset.id
    // 切换到目标笔记，保留当前标签
    const note = this.data.notes.find(n => n.id === id)
    if (note && note.id !== this.data.currentNote.id) {
      this.openNoteDetail(note)
    }
  },

  // 侧边栏内联模式：返回导航
  onSidebarBackToNav() {
    if (this.data.currentNav === 'note-detail') {
      // 还在笔记中，返回内联笔记列表
      this.setData({ sidebarMode: 'inline', inlinePage: 'notes' })
    } else {
      this.setData({ sidebarMode: 'nav' })
    }
  },

  // 侧边栏内联：点击资料中心/设置/个人
  onInlinePageSwitch(e) {
    const page = e.currentTarget.dataset.page
    this.setData({ inlinePage: page })
  },

  onInlineNav(e) {
    const target = e.currentTarget.dataset.target
    if (target === 'settings') wx.navigateTo({ url: '/pages/settings/settings' })
    else if (target === 'profile') wx.navigateTo({ url: '/pages/profile/profile' })
  },

  onInlineExamTap(e) {
    this.setData({ selectedExam: e.currentTarget.dataset.name }, () => { this.filterResources() })
  },

  // ===== 文档工具栏 =====
  onToggleAIPanel() {
    this.setData({ aiPanelVisible: !this.data.aiPanelVisible })
  },

  onBold() { wx.showToast({ title: '加粗', icon: 'none' }) },
  onItalic() { wx.showToast({ title: '斜体', icon: 'none' }) },
  onUnderline() { wx.showToast({ title: '下划线', icon: 'none' }) },
  onInsertImage() {
    wx.chooseMedia({
      count: 1, mediaType: ['image'], sourceType: ['album', 'camera'],
      success: () => wx.showToast({ title: '图片已插入', icon: 'success' })
    })
  },
  onToggleHandwrite() {
    this.setData({ handwriteMode: !this.data.handwriteMode })
    wx.showToast({ title: this.data.handwriteMode ? '手写模式' : '键盘模式', icon: 'none' })
  },
  onUndo() { wx.showToast({ title: '撤销', icon: 'none' }) },
  onRedo() { wx.showToast({ title: '重做', icon: 'none' }) },

  onEditNote() {
    if (this.data.currentNote.id) {
      wx.navigateTo({ url: `/pages/editor/editor?id=${this.data.currentNote.id}` })
    }
  },

  onMoreNote() {
    wx.showActionSheet({
      itemList: ['编辑', '导出PDF', '分享', '移至废纸篓'],
      success: (res) => {
        if (res.tapIndex === 3) {
          wx.showModal({
            title: '删除笔记', content: '确定移至废纸篓？',
            success: (r) => { if (r.confirm) { wx.showToast({ title: '已移至废纸篓', icon: 'success' }) } }
          })
        } else {
          wx.showToast({ title: '功能开发中', icon: 'none' })
        }
      }
    })
  },

  // 手写画布
  onCanvasTouchStart(e) { },
  onCanvasTouchMove(e) { },
  onCanvasTouchEnd(e) { },

  // ===== AI =====
  onAIExplain() { wx.showToast({ title: 'AI 正在生成解释...', icon: 'none' }) },
  onAISimilar() { wx.showToast({ title: 'AI 正在生成相似题目...', icon: 'none' }) },
  onAIExpand() { wx.showToast({ title: 'AI 正在扩展笔记...', icon: 'none' }) },
  onAIQuiz() { wx.showToast({ title: 'AI 正在生成考题...', icon: 'none' }) },

  // ===== 文件夹 =====
  onFolderTap(e) {
    const id = e.currentTarget.dataset.id
    const folder = this.data.folders.find(f => f.id === id)
    if (folder) {
      const folderNotes = this.data.notes.filter((_, i) => i % 2 === 0)
      this.setData({ currentFolder: folder, folderNotes })
    }
  },

  onBreadcrumbRoot() {
    this.setData({ currentFolder: null, folderNotes: [] })
  },

  onAddFolder() {
    wx.showModal({
      title: '新建文件夹', editable: true, placeholderText: '输入文件夹名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const folders = [...this.data.folders, { id: Date.now(), name: res.content, count: 0 }]
          this.setData({ folders })
          wx.showToast({ title: '创建成功', icon: 'success' })
        }
      }
    })
  },

  // ===== 废纸篓 =====
  onRestore(e) {
    const id = e.currentTarget.dataset.id
    const trashItems = this.data.trashItems.filter(t => t.id !== id)
    this.setData({ trashItems, trashCount: trashItems.length })
    wx.showToast({ title: '已恢复', icon: 'success' })
  },

  onDeletePermanent(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '永久删除', content: '删除后无法恢复',
      success: (res) => {
        if (res.confirm) {
          const trashItems = this.data.trashItems.filter(t => t.id !== id)
          this.setData({ trashItems, trashCount: trashItems.length })
          wx.showToast({ title: '已永久删除', icon: 'success' })
        }
      }
    })
  },

  onClearTrash() {
    wx.showModal({
      title: '清空废纸篓', content: '所有内容将被永久删除',
      success: (res) => {
        if (res.confirm) { this.setData({ trashItems: [], trashCount: 0 }); wx.showToast({ title: '已清空', icon: 'success' }) }
      }
    })
  },

  // ===== 资料中心 =====
  onExamChange(e) {
    this.setData({ selectedExam: e.currentTarget.dataset.name }, () => { this.filterResources() })
  },

  filterResources() {
    const { rawResources, selectedExam } = this.data
    const filtered = rawResources.filter(r => r.examName === selectedExam && r.isRealExam)
    const groups = {}
    filtered.forEach(item => {
      if (!groups[item.year]) groups[item.year] = []
      groups[item.year].push(item)
    })
    const groupedResources = Object.keys(groups).sort((a, b) => b - a).map(year => ({ year, list: groups[year] }))
    this.setData({ groupedResources })
  },

  onOpenResource(e) {
    const id = e.currentTarget.dataset.id
    const resource = this.data.rawResources.find(r => r.id === id)
    if (resource) {
      this.openNoteDetail({ id: `resource-${resource.id}`, title: resource.title, type: 'notes', typeLabel: '真题' })
    }
  },

  onDownloadResource(e) {
    const id = e.currentTarget.dataset.id
    const folderNames = this.data.folders.map(f => f.name)
    folderNames.push('新建文件夹...')
    wx.showActionSheet({
      itemList: folderNames,
      success: (res) => {
        if (res.tapIndex === this.data.folders.length) {
          wx.showModal({
            title: '新建文件夹', editable: true, placeholderText: '输入文件夹名称',
            success: (r) => {
              if (r.confirm && r.content) {
                const folders = [...this.data.folders, { id: Date.now(), name: r.content, count: 1 }]
                this.setData({ folders })
                wx.showToast({ title: '下载完成', icon: 'success' })
              }
            }
          })
        } else { wx.showToast({ title: '下载完成', icon: 'success' }) }
      }
    })
  },

  // ===== 新建弹窗 =====
  onShowAddMenu() { this.setData({ showAddMenu: true, addStep: 0, addType: '' }) },
  onHideAddMenu() { this.setData({ showAddMenu: false, addStep: 0, addType: '' }) },
  stopPropagation() { },

  onSelectAddType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({ addType: type, addStep: 1 })
  },

  onConfirmCreate(e) {
    const folderId = e.currentTarget.dataset.folderId
    const folder = this.data.folders.find(f => f.id === folderId)
    this.onHideAddMenu()

    const url = this.data.addType === 'mistake'
      ? '/pages/editor/editor?type=mistake'
      : '/pages/editor/editor?type=note'

    wx.navigateTo({ url })
  },

  onCreateInNewFolder() {
    this.onHideAddMenu()
    wx.showModal({
      title: '新建文件夹', editable: true, placeholderText: '输入文件夹名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const folders = [...this.data.folders, { id: Date.now(), name: res.content, count: 0 }]
          this.setData({ folders })
          wx.navigateTo({ url: '/pages/editor/editor?type=note' })
        }
      }
    })
  },

  // ===== 导航 =====
  onProfile() {
    if (this.data.currentNav === 'note-detail') {
      this.setData({ sidebarMode: 'inline', inlinePage: 'profile' })
    } else {
      wx.navigateTo({ url: '/pages/profile/profile' })
    }
  },

  onSettings() {
    if (this.data.currentNav === 'note-detail') {
      this.setData({ sidebarMode: 'inline', inlinePage: 'settings' })
    } else {
      wx.navigateTo({ url: '/pages/settings/settings' })
    }
  },

  onToggleDarkMode(e) {
    this.setData({ isDarkMode: e.detail ? e.detail.value : !this.data.isDarkMode })
  },
})
