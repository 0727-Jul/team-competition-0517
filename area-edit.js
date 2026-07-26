Page({
  data: {
    cameraId: '',
    videoFrame: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=camera%20monitoring%20frame&image_size=landscape_16_9',
    vertices: [],
    polygonPath: '',
    showNameInput: false,
    areaName: ''
  },
  onLoad: function(options) {
    const id = options.id;
    this.setData({ cameraId: id });
  },
  // 返回按钮
  navigateBack: function() {
    wx.navigateBack();
  },
  // 添加顶点
  addVertex: function(e) {
    const { x, y } = e.detail;
    const newVertex = { x, y };
    const updatedVertices = [...this.data.vertices, newVertex];
    this.setData({ vertices: updatedVertices });
    this.updatePolygonPath(updatedVertices);
  },
  // 更新多边形路径
  updatePolygonPath: function(vertices) {
    if (vertices.length < 3) {
      this.setData({ polygonPath: '' });
      return;
    }
    const path = vertices.map(v => `${v.x}rpx ${v.y}rpx`).join(', ');
    this.setData({ polygonPath: path });
  },
  // 完成绘制
  completeDrawing: function() {
    if (this.data.vertices.length < 3) {
      wx.showToast({ title: '请至少添加3个顶点', icon: 'none' });
      return;
    }
    this.setData({ showNameInput: true });
  },
  // 输入区域名称
  inputAreaName: function(e) {
    this.setData({ areaName: e.detail.value });
  },
  // 确认区域名称
  confirmAreaName: function() {
    if (!this.data.areaName) {
      wx.showToast({ title: '请输入区域名称', icon: 'none' });
      return;
    }
    this.setData({ showNameInput: false });
    wx.showToast({ title: '区域名称已确认', icon: 'success' });
  },
  // 保存区域
  saveArea: function() {
    if (this.data.vertices.length < 3) {
      wx.showToast({ title: '请先绘制区域', icon: 'none' });
      return;
    }
    if (!this.data.areaName) {
      wx.showToast({ title: '请输入区域名称', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '保存区域',
      content: '是否应用该区域到摄像头？',
      success: (res) => {
        if (res.confirm) {
          // 同步到后端
          wx.showToast({ title: '区域保存成功', icon: 'success' });
          wx.navigateBack();
        }
      }
    });
  },
  // 取消编辑
  cancelEdit: function() {
    wx.showModal({
      title: '取消编辑',
      content: '确定要取消编辑吗？',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack();
        }
      }
    });
  }
})