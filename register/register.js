Page({
  data: {
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    countdown: 0
  },
  
  onLoad: function() {
    // 页面加载时的逻辑
  },
  
  // 返回登录页面
  navigateBack: function() {
    wx.navigateBack();
  },
  
  // 跳转到登录页面
  navigateToLogin: function() {
    wx.redirectTo({
      url: '/pages/login/login'
    });
  },
  
  // 绑定手机号输入
  bindPhoneInput: function(e) {
    this.setData({
      phone: e.detail.value
    });
  },
  
  // 绑定验证码输入
  bindCodeInput: function(e) {
    this.setData({
      code: e.detail.value
    });
  },
  
  // 绑定密码输入
  bindPasswordInput: function(e) {
    this.setData({
      password: e.detail.value
    });
  },
  
  // 绑定确认密码输入
  bindConfirmPasswordInput: function(e) {
    this.setData({
      confirmPassword: e.detail.value
    });
  },
  
  // 获取验证码
  getVerificationCode: function() {
    const phone = this.data.phone;
    
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    // 验证手机号格式
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }
    
    // 开始倒计时
    this.setData({
      countdown: 60
    });
    
    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    });
    
    // 倒计时逻辑
    const timer = setInterval(() => {
      if (this.data.countdown > 0) {
        this.setData({
          countdown: this.data.countdown - 1
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);
  },
  
  // 提交注册
  submitRegister: function() {
    const { phone, code, password, confirmPassword } = this.data;
    
    if (!phone) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }
    
    if (!code) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      });
      return;
    }
    
    if (!password) {
      wx.showToast({
        title: '请设置密码',
        icon: 'none'
      });
      return;
    }
    
    if (password.length < 6) {
      wx.showToast({
        title: '密码长度至少6位',
        icon: 'none'
      });
      return;
    }
    
    if (password !== confirmPassword) {
      wx.showToast({
        title: '两次密码输入不一致',
        icon: 'none'
      });
      return;
    }
    
    // 模拟注册成功
    wx.showToast({
      title: '注册成功',
      icon: 'success'
    });
    
    // 保存用户信息到本地存储
    wx.setStorageSync('userInfo', {
      name: phone,
      avatar: ''
    });
    
    // 设置全局夜间模式
    wx.setStorageSync('nightMode', false);
    
    setTimeout(() => {
      // 跳转到首页
      wx.switchTab({
        url: '/pages/index/index'
      });
    }, 1000);
  }
});