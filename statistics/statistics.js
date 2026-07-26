Page({
  data: {
    activeTab: 'overview',
    overviewData: {
      totalAlerts: 156,
      handledRate: 92,
      responseTime: '3.2分钟',
      highRiskAreas: 5
    },
    monthlyData: [
      { month: '1月', count: 18 },
      { month: '2月', count: 22 },
      { month: '3月', count: 28 },
      { month: '4月', count: 35 },
      { month: '5月', count: 25 },
      { month: '6月', count: 28 }
    ],
    categoryData: [
      { name: '声音识别', count: 56, color: '#667eea' },
      { name: '光线监测', count: 42, color: '#764ba2' },
      { name: '语音语义', count: 38, color: '#f093fb' },
      { name: '视频监控', count: 20, color: '#f5576c' }
    ],
    areaList: [
      { name: '小树林', count: 45, level: 'high', x: 20, y: 25 },
      { name: '操场角落', count: 38, level: 'high', x: 65, y: 15 },
      { name: '地下车库', count: 32, level: 'medium', x: 45, y: 55 },
      { name: '教学楼后巷', count: 25, level: 'medium', x: 80, y: 45 },
      { name: '围墙盲区', count: 16, level: 'low', x: 15, y: 70 }
    ]
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '数据统计中心'
    });
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  },

  viewAreaDetail(e) {
    const name = e.currentTarget.dataset.name;
    wx.showToast({
      title: `查看${name}详情`,
      icon: 'none'
    });
  },

  exportReport() {
    wx.showModal({
      title: '导出报表',
      content: '确认导出月度安全分析报表？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '导出中...' });
          setTimeout(() => {
            wx.hideLoading();
            wx.showToast({
              title: '导出成功',
              icon: 'success'
            });
          }, 1500);
        }
      }
    });
  }
})