// profile.js - 个人中心
Page({
  data: {
    userInfo: { avatarUrl: '', nickName: '' },
    stats: { notes: 8, mistakes: 4, days: 15 }
  },

  onLoad() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) this.setData({ userInfo })
  },

  onBack() { wx.navigateBack() },

  onChangeAvatar() {
    wx.chooseMedia({
      count: 1, mediaType: ['image'], sourceType: ['album', 'camera'],
      success: (res) => {
        const avatarUrl = res.tempFiles[0].tempFilePath
        const userInfo = { ...this.data.userInfo, avatarUrl }
        this.setData({ userInfo })
        wx.setStorageSync('userInfo', userInfo)
      }
    })
  },

  onMyNotes() { wx.navigateTo({ url: '/pages/index/index' }) },
  onMyMistakes() { wx.navigateTo({ url: '/pages/index/index' }) },
  onCollections() { wx.showToast({ title: '收藏功能开发中', icon: 'none' }) },
  onHistory() { wx.showToast({ title: '学习记录功能开发中', icon: 'none' }) },
  onSettings() { wx.navigateTo({ url: '/pages/settings/settings' }) },

  onAbout() {
    wx.showModal({
      title: '关于HEnote',
      content: 'HEnote - 智能学习笔记\n版本：1.0.0\n\n记录学习，遇见更好的自己',
      showCancel: false
    })
  }
})
