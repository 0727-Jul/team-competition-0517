Page({
  data: {
    totalAlarms: 28,
    unreadAlarms: 5,
    processedAlarms: 23,
    nightMode: false,
    levelLabels: {
      'high': '高',
      'medium': '中',
      'low': '低'
    },
    typeLabels: {
      'critical': '紧急',
      'warning': '警告'
    },
    timeLabels: {
      'today': '今天',
      'yesterday': '昨天',
      '7days': '近7天'
    },
    alarmList: [
      {
        id: 1,
        title: '异常行为检测',
        description: '检测到人员进入限制区域',
        location: '仓库',
        time: '10:30',
        type: 'critical',
        level: 'high',
        cameraId: 1,
        cameraName: '仓库摄像头',
        read: false
      },
      {
        id: 2,
        title: '摄像头离线',
        description: '电梯摄像头已离线 10 分钟',
        location: '电梯',
        time: '09:45',
        type: 'warning',
        level: 'medium',
        cameraId: 2,
        cameraName: '电梯摄像头',
        read: false
      },
      {
        id: 3,
        title: '异常行为检测',
        description: '检测到可疑人员徘徊',
        location: '停车场',
        time: '08:20',
        type: 'critical',
        level: 'high',
        cameraId: 3,
        cameraName: '停车场摄像头',
        read: true
      },
      {
        id: 4,
        title: '摄像头离线',
        description: '走廊摄像头已离线 5 分钟',
        location: '走廊',
        time: '07:15',
        type: 'warning',
        level: 'medium',
        cameraId: 4,
        cameraName: '走廊摄像头',
        read: true
      },
      {
        id: 5,
        title: '异常行为检测',
        description: '检测到人员携带大件物品',
        location: '正门',
        time: '06:30',
        type: 'warning',
        level: 'low',
        cameraId: 5,
        cameraName: '正门摄像头',
        read: true
      }
    ],
    // 筛选相关
    selectedLevel: null,
    selectedType: null,
    selectedTime: null,
    selectedCamera: null,
    filteredAlarms: [],
    showFilterMenu: false,
    filterMenuTitle: '',
    filterOptions: [],
    currentFilterValue: '',
    currentFilterType: ''
  },

  onLoad() {
    // 初始化夜间模式
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
    // 初始化筛选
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
  },

  // 查看告警详情
  viewAlarmDetail(e) {
    const alarmId = e.currentTarget.dataset.id;
    console.log('查看告警详情', alarmId);
    const updatedAlarmList = this.data.alarmList.map(alarm => {
      if (alarm.id === alarmId) {
        return { ...alarm, read: true };
      }
      return alarm;
    });
    this.setData({
      alarmList: updatedAlarmList,
      unreadAlarms: updatedAlarmList.filter(alarm => !alarm.read).length
    });
    this.updateFilteredAlarms();
    wx.navigateTo({
      url: '/pages/alert/alert-detail?id=' + alarmId
    });
  },

  // 标记全部已读
  markAllRead() {
    const updatedAlarmList = this.data.alarmList.map(alarm => ({
      ...alarm,
      read: true
    }));
    this.setData({
      alarmList: updatedAlarmList,
      unreadAlarms: 0
    });
    this.updateFilteredAlarms();
    wx.showToast({
      title: '已标记全部已读',
      icon: 'success'
    });
  },

  // 显示告警等级筛选
  showLevelFilter() {
    this.setData({
      showFilterMenu: true,
      filterMenuTitle: '选择告警等级',
      filterOptions: [
        { label: '全部', value: null },
        { label: '高', value: 'high' },
        { label: '中', value: 'medium' },
        { label: '低', value: 'low' }
      ],
      currentFilterValue: this.data.selectedLevel,
      currentFilterType: 'level'
    });
  },

  // 显示告警类型筛选
  showTypeFilter() {
    this.setData({
      showFilterMenu: true,
      filterMenuTitle: '选择告警类型',
      filterOptions: [
        { label: '全部', value: null },
        { label: '紧急', value: 'critical' },
        { label: '警告', value: 'warning' }
      ],
      currentFilterValue: this.data.selectedType,
      currentFilterType: 'type'
    });
  },

  // 显示时间筛选
  showTimeFilter() {
    this.setData({
      showFilterMenu: true,
      filterMenuTitle: '选择时间范围',
      filterOptions: [
        { label: '全部', value: null },
        { label: '今天', value: 'today' },
        { label: '昨天', value: 'yesterday' },
        { label: '近7天', value: '7days' }
      ],
      currentFilterValue: this.data.selectedTime,
      currentFilterType: 'time'
    });
  },

  // 关闭筛选菜单
  closeFilterMenu() {
    this.setData({
      showFilterMenu: false
    });
  },

  // 选择筛选选项
  selectFilterOption(e) {
    const value = e.currentTarget.dataset.value;
    const filterType = this.data.currentFilterType;
    
    let updateData = {};
    switch (filterType) {
      case 'level':
        updateData.selectedLevel = value;
        break;
      case 'type':
        updateData.selectedType = value;
        break;
      case 'time':
        updateData.selectedTime = value;
        break;
    }
    
    updateData.showFilterMenu = false;
    this.setData(updateData);
    this.updateFilteredAlarms();
  },

  // 更新筛选后的告警列表
  updateFilteredAlarms() {
    const { alarmList, selectedLevel, selectedType, selectedTime } = this.data;
    
    let filtered = [...alarmList];
    
    // 按等级筛选
    if (selectedLevel) {
      filtered = filtered.filter(alarm => alarm.level === selectedLevel);
    }
    
    // 按类型筛选
    if (selectedType) {
      filtered = filtered.filter(alarm => alarm.type === selectedType);
    }
    
    // 按时间筛选
    if (selectedTime) {
      // 这里只是模拟时间筛选，实际项目中需要根据时间字段进行筛选
      // 由于示例数据没有完整的时间信息，这里只做演示
      if (selectedTime === 'today') {
        // 模拟只显示今天的告警
        filtered = filtered.filter((alarm, index) => index < 2);
      } else if (selectedTime === 'yesterday') {
        // 模拟只显示昨天的告警
        filtered = filtered.filter((alarm, index) => index >= 2 && index < 4);
      } else if (selectedTime === '7days') {
        // 显示近7天的告警（全部）
      }
    }
    
    this.setData({
      filteredAlarms: filtered
    });
  }
})