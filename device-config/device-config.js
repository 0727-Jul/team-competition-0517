Page({
  data: {
    totalDevices: 4,
    onlineDevices: 3,
    offlineDevices: 1,
    devices: [
      {
        id: 1,
        name: '室内',
        ip: '192.168.1.101',
        type: '网络摄像头',
        status: 'online'
      },
      {
        id: 2,
        name: '楼道',
        ip: '192.168.1.102',
        type: '网络摄像头',
        status: 'online'
      },
      {
        id: 3,
        name: '电梯',
        ip: '192.168.1.103',
        type: '网络摄像头',
        status: 'online'
      },
      {
        id: 4,
        name: '正门',
        ip: '192.168.1.104',
        type: '网络摄像头',
        status: 'offline'
      }
    ],
    nightMode: false,
    showEditModal: false,
    editingDevice: null,
    editForm: {
      name: '',
      ip: '',
      type: ''
    },
    deviceTypes: ['网络摄像头', '半球摄像机', '球型摄像机', '枪式摄像机', '红外摄像机'],
    showTypePicker: false
  },

  addDevice() {
    wx.navigateTo({
      url: '../add-device/add-device'
    });
  },

  editDevice(e) {
    const id = e.currentTarget.dataset.id;
    const device = this.data.devices.find(item => item.id === id);
    if (device) {
      this.setData({
        showEditModal: true,
        editingDevice: device,
        editForm: {
          name: device.name,
          ip: device.ip,
          type: device.type
        }
      });
    }
  },

  closeEditModal() {
    this.setData({
      showEditModal: false,
      editingDevice: null,
      showTypePicker: false
    });
  },

  onEditNameInput(e) {
    this.setData({
      'editForm.name': e.detail.value
    });
  },

  onEditIpInput(e) {
    this.setData({
      'editForm.ip': e.detail.value
    });
  },

  onEditTypeInput() {
    this.setData({
      showTypePicker: true
    });
  },

  onTypeSelect(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      'editForm.type': type,
      showTypePicker: false
    });
  },

  closeTypePicker() {
    this.setData({
      showTypePicker: false
    });
  },

  saveDevice() {
    const { editForm, editingDevice } = this.data;

    if (!editForm.name.trim()) {
      wx.showToast({
        title: '请输入设备名称',
        icon: 'none'
      });
      return;
    }

    if (!editForm.ip.trim()) {
      wx.showToast({
        title: '请输入设备IP',
        icon: 'none'
      });
      return;
    }

    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(editForm.ip.trim())) {
      wx.showToast({
        title: '请输入正确的IP地址格式',
        icon: 'none'
      });
      return;
    }

    const devices = this.data.devices.map(device => {
      if (device.id === editingDevice.id) {
        return {
          ...device,
          name: editForm.name.trim(),
          ip: editForm.ip.trim(),
          type: editForm.type || '网络摄像头'
        };
      }
      return device;
    });

    this.setData({
      devices,
      showEditModal: false,
      editingDevice: null
    });

    wx.showToast({
      title: '保存成功',
      icon: 'success'
    });
  },

  deleteDevice() {
    const { editingDevice } = this.data;

    wx.showModal({
      title: '确认删除',
      content: `确定要删除设备"${editingDevice.name}"吗？`,
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          const devices = this.data.devices.filter(device => device.id !== editingDevice.id);
          const onlineDevices = devices.filter(device => device.status === 'online').length;
          const offlineDevices = devices.filter(device => device.status === 'offline').length;

          this.setData({
            devices,
            totalDevices: devices.length,
            onlineDevices,
            offlineDevices,
            showEditModal: false,
            editingDevice: null
          });

          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  toggleDeviceStatus() {
    const { editingDevice } = this.data;

    const devices = this.data.devices.map(device => {
      if (device.id === editingDevice.id) {
        const newStatus = device.status === 'online' ? 'offline' : 'online';
        return {
          ...device,
          status: newStatus
        };
      }
      return device;
    });

    const onlineDevices = devices.filter(device => device.status === 'online').length;
    const offlineDevices = devices.filter(device => device.status === 'offline').length;

    this.setData({
      devices,
      onlineDevices,
      offlineDevices,
      'editingDevice.status': editingDevice.status === 'online' ? 'offline' : 'online'
    });

    wx.showToast({
      title: editingDevice.status === 'online' ? '已设为离线' : '已设为在线',
      icon: 'success'
    });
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
  }
})