Component({
  properties: {
    title: { type: String, value: '' },
    showBack: { type: Boolean, value: true },
    backIcon: { type: String, value: 'back' },
    showAction: { type: Boolean, value: false },
    actionIcon: { type: String, value: 'plus' },
  },
  methods: {
    onBack() { this.triggerEvent('back') },
    onAction() { this.triggerEvent('action') }
  }
})
