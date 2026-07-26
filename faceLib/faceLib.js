Page({
  data: {
    faceList: [],
    showMenu: false,
    currentFaceId: null,
    showEditModal: false,
    editForm: {
      name: '',
      avatar: ''
    },
    nightMode: false
  },

  onLoad() {
    const app = getApp()
    if (!app.globalData.faceList || app.globalData.faceList.length === 0) {
      app.globalData.faceList = [
        {
          id: 1,
          name: '刘笑蕊',
          avatar: '/images/刘笑蕊.jpg',
          time: '2026-04-26 10:00'
        },
        {
          id: 2,
          name: '曹颖',
          avatar: '/images/曹颖.jpg',
          time: '2026-04-26 09:30'
        },
        {
          id: 3,
          name: '杜冰瑞',
          avatar: '/images/杜冰瑞.jpg',
          time: '2026-04-26 09:15'
        },
        {
          id: 4,
          name: '刘涵莹',
          avatar: '/images/刘涵莹.jpg',
          time: '2026-04-26 09:00'
        },
        {
          id: 5,
          name: '任芙函',
          avatar: '/images/任芙函.jpg',
          time: '2026-04-26 08:45'
        }
      ]
    }
    this.setData({
      faceList: app.globalData.faceList
    })
    
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },

  showActionMenu(e) {
    const faceId = e.currentTarget.dataset.id
    this.setData({
      showMenu: true,
      currentFaceId: faceId
    })
  },

  cancelMenu() {
    this.setData({
      showMenu: false
    })
  },

  editFace() {
    const faceId = this.data.currentFaceId
    const app = getApp()
    const face = app.globalData.faceList.find(item => item.id === faceId)
    if (face) {
      this.setData({
        showMenu: false,
        showEditModal: true,
        editForm: {
          name: face.name,
          avatar: face.avatar
        }
      })
    }
  },

  onEditNameInput(e) {
    this.setData({
      'editForm.name': e.detail.value
    })
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths
        this.setData({
          'editForm.avatar': tempFilePaths[0]
        })
      }
    })
  },

  saveFace() {
    const { editForm, currentFaceId } = this.data
    
    if (!editForm.name.trim()) {
      wx.showToast({
        title: '请输入姓名',
        icon: 'none'
      })
      return
    }
    
    const app = getApp()
    const updatedFaceList = app.globalData.faceList.map(face => {
      if (face.id === currentFaceId) {
        return {
          ...face,
          name: editForm.name.trim(),
          avatar: editForm.avatar,
          time: new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
          })
        }
      }
      return face
    })
    
    app.globalData.faceList = updatedFaceList
    this.setData({
      faceList: updatedFaceList,
      showEditModal: false
    })
    
    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })
  },

  closeEditModal() {
    this.setData({
      showEditModal: false
    })
  },

  deleteFace() {
    const faceId = this.data.currentFaceId
    const app = getApp()
    const updatedFaceList = app.globalData.faceList.filter(face => face.id !== faceId)
    app.globalData.faceList = updatedFaceList
    this.setData({
      faceList: updatedFaceList,
      showMenu: false
    })
    wx.showToast({
      title: '删除成功',
      icon: 'success'
    })
  },

  onShow() {
    const app = getApp()
    this.setData({
      faceList: app.globalData.faceList
    })
    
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
  }
})