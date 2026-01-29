Page({
    data: {
      templateImg: "",
      userImg: ""
    },
  
    onLoad(options) {
      this.setData({
        templateImg: decodeURIComponent(options.templateImg),
        userImg: decodeURIComponent(options.userImg)
      });
    },

    save() {
        tt.showLoading({ title: "保存中..." });
      
        setTimeout(() => {
          tt.hideLoading();
          tt.showToast({
            title: "已保存到相册",
            icon: "success",
            duration: 1500
          });
        }, 1200);
      }
      
  });
  