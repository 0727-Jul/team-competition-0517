Page({
  data: {
    deviceName: '',
    deviceIp: '',
    deviceTypeIndex: 0,
    deviceStatusIndex: 0,
    deviceTypes: ['网络摄像头', '门禁设备', '传感器', '其他'],
    deviceStatuses: ['在线', '离线'],
    nightMode: false
  },
  onLoad: function() {
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },
  onShow: function() {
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
  bindDeviceNameInput: function(e) {
    this.setData({
      deviceName: e.detail.value
    });
  },
  bindDeviceIpInput: function(e) {
    this.setData({
      deviceIp: e.detail.value
    });
  },
  bindDeviceTypeChange: function(e) {
    this.setData({
      deviceTypeIndex: e.detail.value
    });
  },
  bindDeviceStatusChange: function(e) {
    this.setData({
      deviceStatusIndex: e.detail.value
    });
  },
  addDevice: function() {
    const { deviceName, deviceIp, deviceTypeIndex, deviceStatusIndex, deviceTypes, deviceStatuses } = this.data;
    
    if (!deviceName) {
      wx.showToast({
        title: '请输入设备名称',
        icon: 'none'
      });
      return;
    }
    
    if (!deviceIp) {
      wx.showToast({
        title: '请输入设备IP',
        icon: 'none'
      });
      return;
    }
    
    // 模拟添加设备
    const newDevice = {
      id: Date.now(),
      name: deviceName,
      ip: deviceIp,
      type: deviceTypes[deviceTypeIndex],
      status: deviceStatuses[deviceStatusIndex] === '在线' ? 'online' : 'offline'
    };
    
    // 这里可以添加实际的设备添加逻辑，比如调用API
    wx.showToast({
      title: '设备添加成功',
      icon: 'success'
    });
    
    // 延迟返回设备配置页面
    setTimeout(() => {
      wx.navigateBack();
    }, 1000);
  },
  navigateBack: function() {
    wx.navigateBack();
  }
});