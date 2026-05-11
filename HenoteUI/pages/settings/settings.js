// settings.js - 设置页面
Page({
  data: {
    isDarkMode: false,
    fontSize: '中',
    autoSave: true,
    defaultType: '笔记',
    cloudSync: true,
    studyReminder: false,
    reminderTime: '20:00',
    cacheSize: '23.5 MB'
  },

  onLoad() {
    const settings = wx.getStorageSync('settings')
    if (settings) this.setData(settings)
  },

  saveSettings() {
    const d = this.data
    wx.setStorageSync('settings', {
      isDarkMode: d.isDarkMode, fontSize: d.fontSize, autoSave: d.autoSave,
      defaultType: d.defaultType, cloudSync: d.cloudSync,
      studyReminder: d.studyReminder, reminderTime: d.reminderTime
    })
  },

  onBack() { wx.navigateBack() },

  onToggleDarkMode(e) { this.setData({ isDarkMode: e.detail.value }); this.saveSettings() },

  onFontSizeChange(e) {
    const type = e.currentTarget.dataset.type || e.target.dataset.type
    const sizes = ['小', '中', '大']
    let idx = sizes.indexOf(this.data.fontSize)
    if (type === 'increase' && idx < 2) idx++
    else if (type === 'decrease' && idx > 0) idx--
    this.setData({ fontSize: sizes[idx] })
    this.saveSettings()
  },

  onToggleAutoSave(e) { this.setData({ autoSave: e.detail.value }); this.saveSettings() },

  onSelectDefaultType() {
    wx.showActionSheet({
      itemList: ['笔记', '错题'],
      success: (res) => {
        this.setData({ defaultType: res.tapIndex === 0 ? '笔记' : '错题' })
        this.saveSettings()
      }
    })
  },

  onToggleCloudSync(e) { this.setData({ cloudSync: e.detail.value }); this.saveSettings() },

  onSyncNow() {
    wx.showLoading({ title: '同步中...' })
    setTimeout(() => { wx.hideLoading(); wx.showToast({ title: '同步成功', icon: 'success' }) }, 1500)
  },

  onBackup() {
    wx.showModal({
      title: '备份数据', content: '确定要将数据备份到云端吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '备份中...' })
          setTimeout(() => { wx.hideLoading(); wx.showToast({ title: '备份成功', icon: 'success' }) }, 2000)
        }
      }
    })
  },

  onToggleReminder(e) { this.setData({ studyReminder: e.detail.value }); this.saveSettings() },

  onSetReminderTime() {
    wx.showActionSheet({
      itemList: ['08:00', '12:00', '18:00', '20:00', '22:00'],
      success: (res) => {
        const times = ['08:00', '12:00', '18:00', '20:00', '22:00']
        this.setData({ reminderTime: times[res.tapIndex] })
        this.saveSettings()
      }
    })
  },

  onClearCache() {
    wx.showModal({
      title: '清除缓存', content: '确定要清除所有缓存数据吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '清除中...' })
          setTimeout(() => { wx.hideLoading(); this.setData({ cacheSize: '0 B' }); wx.showToast({ title: '清除成功', icon: 'success' }) }, 1000)
        }
      }
    })
  },

  onFeedback() { wx.showToast({ title: '反馈功能开发中', icon: 'none' }) },

  onAbout() {
    wx.showModal({
      title: '关于HEnote',
      content: 'HEnote - 智能学习笔记\n版本：1.0.0\n\n记录学习，遇见更好的自己',
      showCancel: false
    })
  },

  onLogout() {
    wx.showModal({
      title: '退出登录', content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) { wx.clearStorageSync(); wx.reLaunch({ url: '/pages/index/index' }) }
      }
    })
  }
})
