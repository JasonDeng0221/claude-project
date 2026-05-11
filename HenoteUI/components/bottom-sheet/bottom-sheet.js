Component({
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '' },
    showCancel: { type: Boolean, value: true },
  },
  methods: {
    onMaskTap() { this.triggerEvent('close') },
    onCancel() { this.triggerEvent('close') },
    stopPropagation() {},
  }
})
