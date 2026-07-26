Page({
  data: {
    faceImage: '',
    name: '',
    remark: '',
    nightMode: false,
    isLoading: false
  },

  onLoad() {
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
        backgroundColor: '#000000'
      });
    } else {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#667eea'
      });
    }
  },

  chooseImage() {
    if (this.data.isLoading) return;
    
    this.setData({ isLoading: true });
    
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({
          faceImage: tempFilePaths[0]
        });
        wx.showToast({
          title: '图片已选择',
          icon: 'success',
          duration: 1000
        });
      },
      fail: (err) => {
        if (err.errMsg !== 'chooseImage:fail cancel') {
          wx.showToast({
            title: '选择图片失败',
            icon: 'none'
          });
        }
      },
      complete: () => {
        this.setData({ isLoading: false });
      }
    });
  },

  takePhoto() {
    if (this.data.isLoading) return;
    
    this.setData({ isLoading: true });
    
    wx.getSetting({
      success: (res) => {
        if (!res.authSetting['scope.camera']) {
          wx.authorize({
            scope: 'scope.camera',
            success: () => {
              this.openCamera();
            },
            fail: (authErr) => {
              wx.showModal({
                title: '需要相机权限',
                content: '请在设置中允许使用相机',
                confirmText: '去设置',
                cancelText: '取消',
                success: (modalRes) => {
                  if (modalRes.confirm) {
                    wx.openSetting({
                      success: (settingRes) => {
                        if (settingRes.authSetting['scope.camera']) {
                          this.openCamera();
                        } else {
                          wx.showToast({
                            title: '请开启相机权限',
                            icon: 'none'
                          });
                        }
                      }
                    });
                  }
                }
              });
            },
            complete: () => {
              this.setData({ isLoading: false });
            }
          });
        } else {
          this.openCamera();
        }
      },
      fail: () => {
        wx.showToast({
          title: '获取权限失败',
          icon: 'none'
        });
        this.setData({ isLoading: false });
      }
    });
  },

  openCamera() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({
          faceImage: tempFilePaths[0]
        });
        wx.showToast({
          title: '拍照成功',
          icon: 'success',
          duration: 1000
        });
      },
      fail: (err) => {
        if (err.errMsg !== 'chooseImage:fail cancel') {
          wx.showToast({
            title: '拍照失败',
            icon: 'none'
          });
        }
      },
      complete: () => {
        this.setData({ isLoading: false });
      }
    });
  },

  inputName(e) {
    this.setData({
      name: e.detail.value
    });
  },

  inputRemark(e) {
    this.setData({
      remark: e.detail.value
    });
  }
});