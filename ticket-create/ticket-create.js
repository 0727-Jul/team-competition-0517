Page({
  data: {
    formData: {
      title: '',
      level: 'warning',
      location: '',
      description: '',
      priority: 'medium'
    },
    locationList: [
      '小树林', '操场角落', '宿舍楼楼道', '教学楼后巷',
      '地下车库', '围墙盲区', '其他区域'
    ],
    showLocationPicker: false
  },

  onLoad(options) {
    wx.setNavigationBarTitle({
      title: '创建工单'
    });
    if (options.alertId) {
      this.setData({
        'formData.title': '告警关联工单',
        'formData.level': 'urgent',
        'formData.description': '关联告警处理工单'
      });
    }
  },

  onTitleInput(e) {
    this.setData({ 'formData.title': e.detail.value });
  },

  onLevelChange(e) {
    this.setData({ 'formData.level': e.detail.value });
  },

  onPriorityChange(e) {
    this.setData({ 'formData.priority': e.detail.value });
  },

  chooseLocation() {
    this.setData({ showLocationPicker: true });
  },

  selectLocation(e) {
    const location = e.currentTarget.dataset.location;
    this.setData({
      'formData.location': location,
      showLocationPicker: false
    });
  },

  closePicker() {
    this.setData({ showLocationPicker: false });
  },

  onDescInput(e) {
    this.setData({ 'formData.description': e.detail.value });
  },

  submitTicket() {
    const { title, location, description } = this.data.formData;
    if (!title) {
      wx.showToast({ title: '请填写工单标题', icon: 'none' });
      return;
    }
    if (!location) {
      wx.showToast({ title: '请选择位置', icon: 'none' });
      return;
    }
    wx.showLoading({ title: '提交中...' });
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '创建成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1000);
  }
})