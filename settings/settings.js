Page({
  data: {
    // 页面数据
    nightMode: false
  },
  onLoad: function(options) {
    console.log('设置页面加载');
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
        backgroundColor: '#1a1a1a'
      });
    } else {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#667eea'
      });
    }
  },
  navigateToDeviceManagement: function() {
    wx.showToast({
      title: '跳转到设备管理',
      icon: 'none'
    });
    setTimeout(() => {
      wx.navigateTo({
        url: '../device-config/device-config'
      });
    }, 500);
  },
  navigateToAlarmSettings: function() {
    wx.showToast({
      title: '跳报警设置',
      icon: 'none'
    });
    setTimeout(() => {
      wx.navigateTo({
        url: '../alarm-handle/alarm-handle'
      });
    }, 500);
  },
  navigateToNetworkSettings: function() {
    wx.showToast({
      title: '跳转网络设置',
      icon: 'none'
    });
    setTimeout(() => {
      wx.navigateTo({
        url: '../device-config/device-config'
      });
    }, 500);
  },
  navigateToAbout: function() {
    wx.showToast({
      title: '跳转关于页面',
      icon: 'none'
    });
    setTimeout(() => {
      wx.navigateTo({
        url: '../faq/faq'
      });
    }, 500);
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
  onShareAppMessage: function() {
    return {
      title: '智鉴卫盾小程序',
      desc: '智能安全监控平台',
      path: '/pages/index/index'
    };
  }
});