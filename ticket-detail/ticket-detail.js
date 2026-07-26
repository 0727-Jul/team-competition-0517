Page({
  data: {
    ticket: {
      id: 1,
      title: '小树林求救信号处理',
      level: 'urgent',
      status: 'pending',
      location: '小树林',
      createTime: '2026-04-29 14:30:25',
      description: '语音语义识别系统检测到求救关键词，需立即处理',
      relatedAlert: 1,
      priority: 'high',
      traceList: [
        { time: '14:30:25', action: '工单自动创建', user: 'AI系统' },
        { time: '14:30:30', action: '推送至安保组', user: '系统' }
      ]
    },
    assigneeList: [
      { id: 1, name: '张安保', role: '安保组长', status: 'online' },
      { id: 2, name: '李安保', role: '安保人员', status: 'online' },
      { id: 3, name: '王安保', role: '安保人员', status: 'busy' }
    ]
  },

  onLoad(options) {
    wx.setNavigationBarTitle({
      title: '工单详情'
    });
  },

  assignTicket(e) {
    const id = e.currentTarget.dataset.id;
    const name = e.currentTarget.dataset.name;
    wx.showModal({
      title: '派单确认',
      content: `确认派单给 ${name}？`,
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '派单成功',
            icon: 'success'
          });
        }
      }
    });
  },

  addTrace() {
    wx.showModal({
      title: '添加处理记录',
      editable: true,
      placeholderText: '请输入处理记录...',
      success: (res) => {
        if (res.confirm && res.content) {
          wx.showToast({
            title: '记录成功',
            icon: 'success'
          });
        }
      }
    });
  },

  completeTicket() {
    wx.showModal({
      title: '完成工单',
      content: '确认工单已处理完成？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已完成',
            icon: 'success'
          });
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        }
      }
    });
  },

  viewRelatedAlert() {
    wx.navigateTo({
      url: '/pages/graded-detail/graded-detail?id=1'
    });
  }
})