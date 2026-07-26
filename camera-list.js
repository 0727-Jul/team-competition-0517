Page({
  data: {
    originalCameras: [
      {
        id: '1',
        name: '室内',
        status: 'online',
        lastUpdate: '2026-04-29 14:32',
        thumbnail: '/images/室内.jpg'
      },
      {
        id: '2',
        name: '楼道',
        status: 'online',
        lastUpdate: '2026-04-29 16:55',
        thumbnail: '/images/楼道.jpg'
      },
      {
        id: '3',
        name: '电梯',
        status: 'online',
        lastUpdate: '2026-04-29 09:18',
        thumbnail: '/images/电梯.jpg'
      },
      {
        id: '4',
        name: '正门',
        status: 'offline',
        lastUpdate: '2026-04-29 11:27',
        thumbnail: '/images/正门.jpg'
      }
    ],
    cameras: [
      {
        id: '1',
        name: '室内',
        status: 'online',
        lastUpdate: '2026-04-29 14:32',
        thumbnail: '/images/室内.jpg'
      },
      {
        id: '2',
        name: '楼道',
        status: 'online',
        lastUpdate: '2026-04-29 16:55',
        thumbnail: '/images/楼道.jpg'
      },
      {
        id: '3',
        name: '电梯',
        status: 'online',
        lastUpdate: '2026-04-29 09:18',
        thumbnail: '/images/电梯.jpg'
      },
      {
        id: '4',
        name: '正门',
        status: 'offline',
        lastUpdate: '2026-04-29 11:27',
        thumbnail: '/images/正门.jpg'
      }
    ],
    filterOptions: ['全部', '在线', '离线'],
    filterIndex: 0,
    nightMode: false
  },
  onLoad: function(options) {
    console.log('摄像头列表页加载');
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
  },
  navigateToMonitor: function(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '../camera-monitor/camera-monitor?id=' + id
    });
  },
  bindFilterChange: function(e) {
    const filterIndex = e.detail.value;
    this.setData({ filterIndex: filterIndex });
    
    let filteredCameras = this.data.originalCameras;
    if (filterIndex === '1') {
      filteredCameras = this.data.originalCameras.filter(camera => camera.status === 'online');
    } else if (filterIndex === '2') {
      filteredCameras = this.data.originalCameras.filter(camera => camera.status === 'offline');
    }
    
    this.setData({ cameras: filteredCameras });
  },
  addCamera: function() {
    wx.showActionSheet({
      itemList: ['摄像头 1', '摄像头 2', '摄像头 3'],
      success: (res) => {
        const cameraId = res.tapIndex + 1;
        const newCamera = {
        id: (this.data.originalCameras.length + 1).toString(),
        name: '室内' + (this.data.originalCameras.length + 1),
        status: 'online',
        lastUpdate: new Date().toLocaleString('zh-CN'),
        thumbnail: '/images/室内.jpg'
      };
        const updatedOriginalCameras = [...this.data.originalCameras, newCamera];
        let updatedCameras = updatedOriginalCameras;
        
        if (this.data.filterIndex === '1') {
          updatedCameras = updatedOriginalCameras.filter(camera => camera.status === 'online');
        } else if (this.data.filterIndex === '2') {
          updatedCameras = updatedOriginalCameras.filter(camera => camera.status === 'offline');
        }
        
        this.setData({
          originalCameras: updatedOriginalCameras,
          cameras: updatedCameras
        });
        wx.showToast({ title: '摄像头添加成功', icon: 'success' });
      }
    });
  }
})