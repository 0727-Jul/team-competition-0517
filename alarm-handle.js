Page({
  data: {
    totalHandled: 45,
    avgHandleTime: '5分钟',
    pendingAlarms: 2,
    nightMode: false,
    selectedFilter: null,
    handledAlarms: [
      {
        id: 1,
        title: '异常行为检测',
        location: '室内',
        time: '2026-03-19 09:45:12',
        type: 'critical',
        handler: '管理员',
        result: 'resolved',
        image: '/images/室内.jpg',
        gifUrl: '/images/室内.jpg'
      },
      {
        id: 2,
        title: '摄像头离线',
        location: '电梯',
        time: '2026-03-19 08:30:45',
        type: 'warning',
        handler: '管理员',
        result: 'resolved',
        image: '/images/电梯.jpg',
        gifUrl: '/images/电梯里动图.gif'
      },
      
      {
        id: 4,
        title: '异常行为检测',
        location: '楼道',
        time: '2026-03-18 10:15:22',
        type: 'critical',
        handler: '管理员',
        result: 'pending',
        image: '/images/楼道.jpg',
        gifUrl: '/images/楼梯动图.gif'
      },
      {
        id: 5,
        title: '摄像头离线',
        location: '正门',
        time: '2026-03-17 14:50:18',
        type: 'warning',
        handler: '管理员',
        result: 'resolved',
        image: '/images/正门.jpg',
        gifUrl: '/images/正门视频.gif'
      }
    ],
    filteredAlarms: []
  },
  filterAlarms() {
    wx.showActionSheet({
      itemList: ['全部', '已解决', '待跟进'],
      success: (res) => {
        const filterValues = [null, 'resolved', 'pending'];
        const selectedFilter = filterValues[res.tapIndex];
        this.setData({
          selectedFilter: selectedFilter
        });
        this.updateFilteredAlarms();
      }
    });
  },
  
  viewDetail(e) {
    const alarmData = e.currentTarget.dataset.alarm;
    const encodedData = encodeURIComponent(alarmData);
    wx.navigateTo({
      url: '/pages/alarm-detail/alarm-detail?data=' + encodedData
    });
  },
  
  updateFilteredAlarms() {
    const { handledAlarms, selectedFilter } = this.data;
    
    if (!selectedFilter) {
      this.setData({
        filteredAlarms: [...handledAlarms]
      });
    } else {
      const filtered = handledAlarms.filter(alarm => alarm.result === selectedFilter);
      this.setData({
        filteredAlarms: filtered
      });
    }
  },
  
  onLoad() {
    // 初始化夜间模式
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
    // 初始化筛选列表
    this.updateFilteredAlarms();
  },
  
  onShow() {
    // 更新夜间模式
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },
  
  applyNightModeStyle: function() {
    if (this.data.nightMode) {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#1a1a1a'
      });
    } else {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#667eea'
      });
    }
  }
})