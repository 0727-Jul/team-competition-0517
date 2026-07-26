Page({
  data: {
    alarmInfo: {
      id: '',
      title: '',
      location: '',
      time: '',
      type: '',
      handler: '',
      result: '',
      image: '',
      gifUrl: '',
      cameraName: ''
    },
    nightMode: false
  },
  
  locationGifMap: {
    '室内': '/images/摄像头动图.gif',
    '电梯': '/images/电梯里动图.gif',
    '楼道': '/images/楼梯动图.gif',
    '正门': '/images/正门视频.gif'
  },
  
  locationCameraNameMap: {
    '室内': '室内摄像头',
    '电梯': '电梯摄像头',
    '楼道': '楼道摄像头',
    '正门': '正门摄像头'
  },
  
  onLoad: function(options) {
    let alarmInfo = {};
    
    try {
      if (!options) {
        console.warn('options is undefined');
      } else if (!options.data || options.data === '' || options.data === 'undefined') {
        console.warn('options.data is undefined or empty');
      } else {
        let dataStr = typeof options.data === 'string' ? options.data : JSON.stringify(options.data);
        
        if (dataStr === 'undefined') {
          console.warn('dataStr is "undefined" string');
        } else {
          let decodedStr;
          try {
            decodedStr = decodeURIComponent(dataStr);
          } catch (decodeError) {
            console.error('decodeURIComponent failed:', decodeError);
            decodedStr = dataStr;
          }
          
          if (decodedStr && decodedStr.trim() !== '' && decodedStr !== 'undefined') {
            try {
              alarmInfo = JSON.parse(decodedStr);
            } catch (parseError) {
              console.error('JSON.parse failed:', parseError);
              console.log('Attempting to parse as raw object:', decodedStr);
              try {
                alarmInfo = new Function('return ' + decodedStr)();
              } catch (fnError) {
                console.error('Function eval failed:', fnError);
                alarmInfo = {};
              }
            }
          } else {
            console.warn('decoded data is empty or undefined');
          }
        }
      }
    } catch (e) {
      console.error('解析告警数据失败:', e);
      alarmInfo = {};
    }
    
    const defaultInfo = {
      id: '',
      title: '未知告警',
      location: '室内',
      time: '--',
      type: 'warning',
      handler: '未分配',
      result: 'pending',
      image: '',
      gifUrl: '',
      cameraName: ''
    };
    
    this.setData({
      alarmInfo: { ...defaultInfo, ...alarmInfo }
    });
    
    this.setCorrectGifUrl();
    
    const nightMode = wx.getStorageSync('nightMode') || false;
    this.setData({
      nightMode: nightMode
    });
    this.applyNightModeStyle();
  },
  
  setCorrectGifUrl: function() {
    const { alarmInfo } = this.data;
    
    const location = alarmInfo.location || '室内';
    const gifUrl = alarmInfo.gifUrl && alarmInfo.gifUrl !== '' 
      ? alarmInfo.gifUrl 
      : (this.locationGifMap[location] || '/images/摄像头动图.gif');
    const cameraName = alarmInfo.cameraName && alarmInfo.cameraName !== '' 
      ? alarmInfo.cameraName 
      : (this.locationCameraNameMap[location] || '室内摄像头');
    
    this.setData({
      'alarmInfo.gifUrl': gifUrl,
      'alarmInfo.cameraName': cameraName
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
  
  navigateBack: function() {
    wx.navigateBack();
  }
});