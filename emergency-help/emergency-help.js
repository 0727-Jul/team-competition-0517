Page({
  data: {
    isSOSActive: false,
    countdown: 5,
    showConfirm: false,
    location: '获取位置中...',
    helpTypeList: [
      { id: 1, name: '人身安全', icon: '🚨', desc: '遇到危险或威胁' },
      { id: 2, name: '火灾', icon: '🔥', desc: '发现火情' },
      { id: 3, name: '医疗急救', icon: '🏥', desc: '需要紧急医疗' },
      { id: 4, name: '其他', icon: '📞', desc: '其他紧急情况' }
    ],
    selectedType: null,
    recentHelpList: [
      { id: 1, type: '人身安全', time: '2026-04-28 15:30', status: 'completed', location: '操场' },
      { id: 2, type: '其他', time: '2026-04-25 09:15', status: 'completed', location: '教学楼' }
    ]
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '紧急求助'
    });
    this.getCurrentLocation();
  },

  getCurrentLocation() {
    this.setData({ location: '小树林区域 (34.7466°N, 113.6253°E)' });
  },

  startSOS() {
    this.setData({ showConfirm: true });
  },

  cancelSOS() {
    this.setData({ showConfirm: false });
  },

  confirmSOS() {
    this.setData({
      showConfirm: false,
      isSOSActive: true,
      countdown: 5
    });
    this.countdownTimer = setInterval(() => {
      if (this.data.countdown > 0) {
        this.setData({ countdown: this.data.countdown - 1 });
      } else {
        this.sendSOS();
      }
    }, 1000);
  },

  sendSOS() {
    clearInterval(this.countdownTimer);
    wx.vibrateLong();
    wx.showModal({
      title: '求助已发送',
      content: '附近安保人员已收到求助，正在赶来',
      showCancel: false,
      success: () => {
        this.setData({ isSOSActive: false });
      }
    });
  },

  selectHelpType(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({ selectedType: type });
  },

  quickHelp() {
    if (!this.data.selectedType) {
      wx.showToast({ title: '请选择求助类型', icon: 'none' });
      return;
    }
    wx.showLoading({ title: '发送求助...' });
    setTimeout(() => {
      wx.hideLoading();
      wx.showModal({
        title: '求助已发送',
        content: '已通知安保人员前往处理',
        showCancel: false,
        success: () => {
          this.setData({ selectedType: null });
        }
      });
    }, 1000);
  },

  callSecurity() {
    wx.showModal({
      title: '拨打安保电话',
      content: '110-12345678',
      confirmText: '拨打',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '正在拨打...', icon: 'none' });
        }
      }
    });
  },

  viewHelpDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: '查看求助记录', icon: 'none' });
  }
})