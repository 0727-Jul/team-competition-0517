Page({
  data: {
    cameraId: '',
    cameraName: '室内',
    imageUrl: '/images/室内.jpg',
    nightMode: false,
    alarmType: '区域入侵',
    alarmTime: '2026-04-29 15:42',
    showAlarmLevelModal: false,
    currentAlarmLevel: '中',
    showMoreMenu: false,
    isRecording: false,
    recordingDuration: 0,
    recordingDurationStr: '00:00',
    imageUrls: [
      '/images/室内.jpg',
      '/images/室内.jpg',
      '/images/室内.jpg',
      '/images/室内.jpg'
    ]
  },
  onLoad: function(options) {
    const id = options.id;
    this.setData({ cameraId: id });
    this.getCameraInfo(id);
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },
  onShow: function() {
    const nightMode = wx.getStorageSync('nightMode') || false;
    if (this.data.nightMode !== nightMode) {
      this.setData({
        nightMode: nightMode
      });
      this.applyNightModeStyle();
    }
  },
  applyNightModeStyle: function() {
    if (this.data.nightMode) {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#000000'
      });
    } else {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#667eea'
      });
    }
  },
  getCameraInfo: function(id) {
    // 生成4月29日的随机时间
    const generateRandomTime = () => {
      const hour = Math.floor(Math.random() * 24).toString().padStart(2, '0');
      const minute = Math.floor(Math.random() * 60).toString().padStart(2, '0');
      return `2026-04-29 ${hour}:${minute}`;
    };
    
    const cameraInfo = {
      '1': { name: '室内', url: '/images/室内.jpg', time: generateRandomTime() },
      '2': { name: '楼道', url: '/images/楼道.jpg', time: generateRandomTime() },
      '3': { name: '电梯', url: '/images/电梯.jpg', time: generateRandomTime() },
      '4': { name: '正门', url: '/images/正门.jpg', time: generateRandomTime() }
    };
    if (cameraInfo[id]) {
      this.setData({
        cameraName: cameraInfo[id].name,
        imageUrl: cameraInfo[id].url,
        alarmTime: cameraInfo[id].time
      });
    } else {
      this.setData({
        cameraName: '室内',
        imageUrl: '/images/摄像头动图.gif',
        alarmTime: generateRandomTime()
      });
    }
  },
  navigateBack: function() {
    if (this.data.isRecording) {
      wx.showModal({
        title: '提示',
        content: '录制视频中不能返回，要停止录制视频才能返回',
        confirmText: '停止录制',
        cancelText: '继续录制',
        success: (res) => {
          if (res.confirm) {
            this.stopRecording();
          }
        }
      });
      return;
    }
    wx.navigateBack();
  },
  navigateToAreaEdit: function() {
    wx.navigateTo({
      url: '../area-edit/area-edit?id=' + this.data.cameraId
    });
  },
  toggleNightMode: function() {
    const newNightMode = !this.data.nightMode;
    this.setData({ nightMode: newNightMode });
    wx.setStorageSync('nightMode', newNightMode);
    this.applyNightModeStyle();
    wx.showToast({
      title: newNightMode ? '夜间模式已开启' : '日间模式已开启',
      icon: 'success'
    });
  },
  setAlarmLevel: function() {
    this.setData({ showAlarmLevelModal: true });
  },
  closeAlarmLevelModal: function() {
    this.setData({ showAlarmLevelModal: false });
  },
  selectAlarmLevel: function(e) {
    const level = e.currentTarget.dataset.level;
    this.setData({
      currentAlarmLevel: level,
      showAlarmLevelModal: false
    });
    wx.showToast({ title: '告警等级已设置为' + level, icon: 'success' });
  },
  stopPropagation: function() {
    // 阻止事件冒泡
  },
  deviceLinkage: function() {
    wx.showModal({
      title: '设备联动',
      content: '选择要联动的设备',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '设备联动设置成功', icon: 'success' });
        }
      }
    });
  },
  showMoreMenu: function() {
    this.setData({ showMoreMenu: true });
  },
  closeMoreMenu: function() {
    this.setData({ showMoreMenu: false });
  },
  refreshCamera: function() {
    this.setData({ showMoreMenu: false });
    wx.showToast({ title: '正在刷新画面...', icon: 'loading', duration: 1500 });
    
    setTimeout(() => {
      const images = this.data.imageUrls;
      const currentIndex = images.indexOf(this.data.imageUrl);
      const nextIndex = (currentIndex + 1) % images.length;
      
      this.setData({
        imageUrl: images[nextIndex]
      });
      
      wx.showToast({ title: '画面刷新成功', icon: 'success', duration: 1000 });
    }, 1500);
  },
  snapshot: function() {
    this.setData({ showMoreMenu: false });
    
    wx.showLoading({ title: '正在截图...' });
    
    setTimeout(() => {
      wx.hideLoading();
      
      wx.showModal({
        title: '截图成功',
        content: '截图已保存到相册',
        confirmText: '查看相册',
        cancelText: '知道了',
        success: (res) => {
          if (res.confirm) {
            wx.showToast({ title: '正在打开相册', icon: 'none' });
          }
        }
      });
    }, 800);
  },
  recordVideo: function() {
    this.setData({ showMoreMenu: false });
    
    if (!this.data.isRecording) {
      this.setData({
        isRecording: true,
        recordingDuration: 0
      });
      
      wx.showToast({ title: '开始录制视频', icon: 'success' });
      
      this.recordingTimer = setInterval(() => {
        const newDuration = this.data.recordingDuration + 1;
        this.setData({
          recordingDuration: newDuration,
          recordingDurationStr: this.formatDuration(newDuration)
        });
      }, 1000);
      
      setTimeout(() => {
        if (this.data.isRecording) {
          this.stopRecording();
        }
      }, 30000);
    } else {
      this.stopRecording();
    }
  },
  stopRecording: function() {
    if (this.recordingTimer) {
      clearInterval(this.recordingTimer);
      this.recordingTimer = null;
    }
    
    const duration = this.formatDuration(this.data.recordingDuration);
    
    this.setData({
      isRecording: false,
      recordingDuration: 0
    });
    
    wx.showModal({
      title: '录制完成',
      content: `视频已录制 ${duration}，已保存到相册`,
      confirmText: '查看相册',
      cancelText: '知道了',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '正在打开相册', icon: 'none' });
        }
      }
    });
  },
  formatDuration: function(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  },
  cameraSettings: function() {
    this.setData({ showMoreMenu: false });
    
    wx.showActionSheet({
      itemList: ['调整画质', '调整帧率', '开启声音', '关闭声音', '自动对焦', '手动对焦'],
      success: (res) => {
        const actions = ['画质已调整为高清', '帧率已调整为30fps', '声音已开启', '声音已关闭', '已开启自动对焦', '已切换为手动对焦'];
        wx.showToast({ title: actions[res.tapIndex], icon: 'success' });
      },
      fail: () => {
        wx.showToast({ title: '已取消设置', icon: 'none' });
      }
    });
  }
})