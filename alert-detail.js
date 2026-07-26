// alert-detail.js
Page({
  data: {
    alertData: {
      id: 1,
      time: '2026-03-18 10:23:45',
      
      camera: '正门',
      type: '',
      level: '高',
      levelColor: '#ff0000',
      isVideo: false,
      image: '/images/正门.jpg',
      video: '',
      description: '正门',
      location: '正门',
      mapImage: '/images/正门.jpg'
    },
    nightMode: false
  },
  
  onLoad(options) {
    const { id } = options;
    // 根据id获取对应的摄像头数据
    const cameraData = {
      1: { camera: '室内', level: '高', levelColor: '#ff0000', image: '/images/室内.jpg', mapImage: '/images/室内.jpg', persons: [{top: '35%', left: '38%', width: '90rpx', height: '130rpx'}] },
      2: { camera: '正门', level: '低', levelColor: '#4caf50', image: '/images/正门.jpg', mapImage: '/images/正门人物.jpg', persons: [{top: '50%', left: '45%', width: '75rpx', height: '110rpx'}] },
      3: { camera: '电梯', level: '中', levelColor: '#ff9800', image: '/images/电梯.jpg', mapImage: '/images/电梯里.jpg', persons: [{top: '40%', left: '22%', width: '65rpx', height: '85rpx'}, {top: '40%', left: '47%', width: '65rpx', height: '85rpx'}, {top: '40%', left: '72%', width: '65rpx', height: '85rpx'}] },
      4: { camera: '楼道', level: '低', levelColor: '#4caf50', image: '/images/楼道.jpg', mapImage: '/images/楼道人物.jpg', persons: [{top: '30%', left: '40%', width: '100rpx', height: '140rpx'}] }
    };
    
    const data = cameraData[id] || cameraData[1];
    this.setData({
      'alertData.camera': data.camera,
      'alertData.level': data.level,
      'alertData.levelColor': data.levelColor,
      'alertData.image': data.image,
      'alertData.mapImage': data.mapImage,
      'alertData.description': data.camera,
      'alertData.location': data.camera,
      'alertData.persons': data.persons
    });
    
    // 初始化夜间模式
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },
  
  onShow() {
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
  
  // 联动设备
  triggerDevice() {
    wx.showModal({
      title: '联动设备',
      content: '确定要触发联动设备吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '联动设备已触发',
            icon: 'success'
          });
        }
      }
    });
  },
  
  // 标记为误报
  markAsFalseAlarm() {
    wx.showModal({
      title: '标记误报',
      content: '确定要标记为误报吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已标记为误报',
            icon: 'success'
          });
        }
      }
    });
  },
  
  // 分享告警
  shareAlert() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  // 分享到好友
  onShareAppMessage() {
    return {
      title: '安全告警：' + this.data.alertData.type,
      path: 'alert-detail?id=' + this.data.alertData.id,
      imageUrl: this.data.alertData.image
    };
  },
  
  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '安全告警：' + this.data.alertData.type,
      imageUrl: this.data.alertData.image
    };
  },
  
  // 返回上一页
  goBack() {
    wx.navigateBack({
      delta: 1
    });
  }
})