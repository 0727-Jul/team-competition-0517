Page({
  data: {
    currentRole: 'admin',
    roleList: [
      {
        id: 'student',
        name: '学生',
        icon: '👨‍🎓',
        description: '普通学生用户',
        permissions: ['查看告警', '紧急求助', '个人中心'],
        count: 1256
      },
      {
        id: 'dorm',
        name: '宿管',
        icon: '🏠',
        description: '宿舍管理员',
        permissions: ['查看告警', '处理工单', '宿舍管理', '紧急求助'],
        count: 32
      },
      {
        id: 'security',
        name: '安保',
        icon: '👮',
        description: '安保人员',
        permissions: ['查看告警', '处理工单', '实时监控', '紧急响应', '巡逻记录'],
        count: 18
      },
      {
        id: 'admin',
        name: '管理员',
        icon: '👨‍💼',
        description: '系统管理员',
        permissions: ['全部功能'],
        count: 5
      }
    ],
    userList: [
      { id: 1, name: '张三', role: 'student', phone: '138****1234', status: 'active' },
      { id: 2, name: '李四', role: 'dorm', phone: '139****5678', status: 'active' },
      { id: 3, name: '王五', role: 'security', phone: '137****9012', status: 'active' },
      { id: 4, name: '赵六', role: 'admin', phone: '136****3456', status: 'active' }
    ]
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '角色权限管理'
    });
  },

  viewRoleDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({
      title: '查看角色详情',
      icon: 'none'
    });
  },

  editUserRole(e) {
    const id = e.currentTarget.dataset.id;
    wx.showActionSheet({
      itemList: ['编辑角色', '禁用用户', '删除用户'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.showToast({ title: '编辑角色', icon: 'none' });
        }
      }
    });
  },

  addUser() {
    wx.showToast({
      title: '添加用户',
      icon: 'none'
    });
  }
})