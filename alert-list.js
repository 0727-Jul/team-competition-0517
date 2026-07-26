// alert-list.js
Page({
  data: {
    // 筛选状态
    selectedLevel: '',
    selectedType: '',
    selectedTime: '',
    
    // 筛选弹窗
    showFilterModal: false,
    filterModalTitle: '',
    filterOptions: [],
    selectedFilterValue: '',
    currentFilterType: '',
    
    // 夜间模式
    nightMode: false,
    
    // 告警列表数据
    alertList: [
      {
        id: 1,
        time: '2026-04-29 14:32:15',
        camera: '室内',
        type: '',
        level: '高',
        levelColor: '#ff0000',
        image: '/images/室内.jpg'
      },
      {
        id: 3,
        time: '2026-04-29 09:18:47',
        camera: '电梯',
        type: '',
        level: '中',
        levelColor: '#ff9800',
        image: '/images/电梯.jpg'
      },
      {
        id: 4,
        time: '2026-04-29 16:55:23',
        camera: '楼道',
        type: '',
        level: '低',
        levelColor: '#4caf50',
        image: '/images/楼道.jpg'
      },
      {
        id: 2,
        time: '2026-04-29 11:27:38',
        camera: '正门',
        type: '',
        level: '低',
        levelColor: '#4caf50',
        image: '/images/正门.jpg'
      }
    ],
    filteredAlertList: []
  },
  
  // 页面加载
  onLoad() {
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode,
      filteredAlertList: this.getFilteredAlerts()
    });
    this.applyNightModeStyle();
  },
  
  // 导航到详情页
  navigateToDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: 'alert-detail?id=' + id
    });
  },
  
  // 显示等级筛选
  showLevelFilter() {
    this.setData({
      showFilterModal: true,
      filterModalTitle: '告警等级',
      filterOptions: [
        { id: 0, label: '全部', value: '' },
        { id: 1, label: '高', value: '高' },
        { id: 2, label: '中', value: '中' },
        { id: 3, label: '低', value: '低' }
      ],
      selectedFilterValue: this.data.selectedLevel,
      currentFilterType: 'level'
    });
  },
  
  // 显示类型筛选
  showTypeFilter() {
    this.setData({
      showFilterModal: true,
      filterModalTitle: '告警类型',
      filterOptions: [
        { id: 0, label: '全部', value: '' },
        { id: 1, label: '区域入侵', value: '区域入侵' },
        { id: 2, label: '奔跑', value: '奔跑' },
        { id: 3, label: '打架', value: '打架' },
        { id: 4, label: '陌生人', value: '陌生人' }
      ],
      selectedFilterValue: this.data.selectedType,
      currentFilterType: 'type'
    });
  },
  
  // 显示时间筛选
  showTimeFilter() {
    this.setData({
      showFilterModal: true,
      filterModalTitle: '时间筛选',
      filterOptions: [
        { id: 0, label: '全部', value: '' },
        { id: 1, label: '今天', value: 'today' },
        { id: 2, label: '昨天', value: 'yesterday' },
        { id: 3, label: '近7天', value: '7days' },
        { id: 4, label: '近30天', value: '30days' }
      ],
      selectedFilterValue: this.data.selectedTime,
      currentFilterType: 'time'
    });
  },
  
  // 选择筛选选项
  selectFilterOption(e) {
    const { value } = e.currentTarget.dataset;
    this.setData({
      selectedFilterValue: value
    });
  },
  
  // 关闭筛选弹窗
  closeFilterModal() {
    this.setData({
      showFilterModal: false
    });
  },
  
  // 重置筛选
  resetFilter() {
    this.setData({
      selectedFilterValue: ''
    });
  },
  
  // 确认筛选
  confirmFilter() {
    const { currentFilterType, selectedFilterValue } = this.data;
    
    switch(currentFilterType) {
      case 'level':
        this.setData({ selectedLevel: selectedFilterValue });
        break;
      case 'type':
        this.setData({ selectedType: selectedFilterValue });
        break;
      case 'time':
        this.setData({ selectedTime: selectedFilterValue });
        break;
    }
    
    this.setData({ showFilterModal: false });
    // 更新筛选结果
    this.setData({
      filteredAlertList: this.getFilteredAlerts()
    });
  },
  
  // 获取筛选后的告警列表
  getFilteredAlerts() {
    const { alertList, selectedLevel, selectedType, selectedTime } = this.data;
    
    return alertList.filter(alert => {
      // 等级筛选
      if (selectedLevel && alert.level !== selectedLevel) {
        return false;
      }
      
      // 类型筛选
      if (selectedType && alert.type !== selectedType) {
        return false;
      }
      
      // 时间筛选（模拟）
      if (selectedTime) {
        // 这里只是模拟时间筛选，实际项目中需要根据时间字段进行筛选
        // 由于示例数据没有完整的时间信息，这里只做演示
        if (selectedTime === 'today' && !alert.time.includes('10:')) {
          return false;
        } else if (selectedTime === 'yesterday' && !alert.time.includes('09:')) {
          return false;
        } else if (selectedTime === '7days' && !alert.time.includes('08:')) {
          return false;
        }
      }
      
      return true;
    });
  },
  
  onShow() {
    const nightMode = wx.getStorageSync('nightMode') || false;
    if (this.data.nightMode !== nightMode) {
      this.setData({
        nightMode: nightMode
      });
      this.applyNightModeStyle();
    }
    // 确保TabBar样式正确
    wx.setTabBarStyle({
      backgroundColor: nightMode ? '#1a1a1a' : '#ffffff',
      color: nightMode ? '#999999' : '#666666',
      selectedColor: '#667eea',
      borderStyle: nightMode ? 'black' : 'white'
    });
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