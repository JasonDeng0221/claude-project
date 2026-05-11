// resources.js - 资料中心
Page({
  data: {
    searchText: '',
    currentCategory: 'all',
    categoryName: '全部资料',
    categories: ['all', 'cet4', 'cet6', 'kaoyan', 'gongkao', 'teacher', 'computer'],

    hotResources: [
      { id: 1, title: '英语四级真题集（2020-2024）', description: '含听力原文及答案解析', size: '25.6MB', downloads: 12580, icon: '📄' },
      { id: 2, title: '考研数学复习全书', description: '高数+线代+概率论', size: '45.2MB', downloads: 8960, icon: '📐' },
      { id: 3, title: '公务员行测技巧大全', description: '言语理解+数量关系+判断推理', size: '18.8MB', downloads: 7520, icon: '📋' },
    ],

    resources: [
      { id: 4, title: '英语四级高频词汇手册', description: '精选2500个高频词汇', size: '5.2MB', downloads: 15800, icon: '📕', category: 'cet4' },
      { id: 5, title: '英语六级真题集（2019-2024）', description: '含听力原文及答案解析', size: '32.1MB', downloads: 9200, icon: '📄', category: 'cet6' },
      { id: 6, title: '考研政治核心考点', description: '马原+毛概+思修+时政', size: '12.5MB', downloads: 11200, icon: '📖', category: 'kaoyan' },
      { id: 7, title: '教师资格证综合素质', description: '教育知识与能力+综合素质', size: '8.6MB', downloads: 6800, icon: '📚', category: 'teacher' },
      { id: 8, title: '计算机二级Python教程', description: '基础知识+真题练习', size: '15.3MB', downloads: 9500, icon: '💻', category: 'computer' },
      { id: 9, title: '公务员申论写作模板', description: '大作文+小作文模板', size: '3.2MB', downloads: 8500, icon: '✏️', category: 'gongkao' },
      { id: 10, title: '英语四级听力技巧', description: '短对话+长对话+短文听力', size: '22.4MB', downloads: 13200, icon: '🎧', category: 'cet4' },
      { id: 11, title: '考研英语阅读理解精讲', description: '真题解析+技巧总结', size: '16.8MB', downloads: 7800, icon: '📑', category: 'kaoyan' },
    ],

    showDownloadModal: false,
    downloadProgress: 0
  },

  onSearch(e) {
    this.setData({ searchText: e.detail.value })
  },

  onCategoryChange(e) {
    const category = e.currentTarget.dataset.category
    const names = { all: '全部资料', cet4: '英语四级', cet6: '英语六级', kaoyan: '考研', gongkao: '考公', teacher: '教师资格', computer: '计算机等级' }
    this.setData({ currentCategory: category, categoryName: names[category] || category })
  },

  onResourceTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('Open resource:', id)
  },

  onDownload(e) {
    this.setData({ showDownloadModal: true, downloadProgress: 0 })
    const timer = setInterval(() => {
      let progress = this.data.downloadProgress + 15
      if (progress >= 100) {
        progress = 100
        clearInterval(timer)
        setTimeout(() => {
          this.setData({ showDownloadModal: false })
          wx.showToast({ title: '下载完成', icon: 'success' })
        }, 400)
      }
      this.setData({ downloadProgress: progress })
    }, 200)
  },

  onBack() {
    wx.navigateBack()
  }
})
