Page({
  data: {
    activeStatus: 'all',
    ticketList: [
      {
        id: 1,
        title: '小树林求救信号处理',
        level: 'urgent',
        status: 'pending',
        assignee: '',
        createTime: '2026-04-29 14:30',
        location: '小树林'
      },
      {
        id: 2,
        title: '宿舍302噪音处理',
        level: 'warning',
        status: 'processing',
        assignee: '张安保',
        createTime: '2026-04-29 14:20',
        location: '宿舍楼302'
      },
      {
        id: 3,
        title: '教学楼灯光故障维修',
        level: 'info',
        status: 'processing',
        assignee: '李师傅',
        createTime: '2026-04-29 14:15',
        location: '教学楼B栋'
      },
      {
        id: 4,
        title: '操场异常声音核查',
        level: 'warning',
        status: 'completed',
        assignee: '王安保',
        createTime: '2026-04-29 13:45',
        location: '操场角落',
        completeTime: '2026-04-29 14:10'
      }
    ]
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '工单处理中心'
    });
  },

  switchStatus(e) {
    const status = e.currentTarget.dataset.status;
    this.setData({ activeStatus: status });
  },

  viewDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/ticket-detail/ticket-detail?id=${id}`
    });
  },

  createTicket() {
    wx.navigateTo({
      url: '/pages/ticket-create/ticket-create'
    });
  }
})