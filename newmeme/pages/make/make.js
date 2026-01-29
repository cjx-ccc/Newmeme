Page({
    data: {
      templateImg: "",
      userImg: "",
      loading: false
    },
  
    onLoad(options) {
      this.setData({
        templateImg: decodeURIComponent(options.templateImg || "")
      });
    },
  
    chooseImage() {
      tt.chooseImage({
        count: 1,
        success: (res) => {
          this.setData({
            userImg: res.tempFilePaths[0]
          });
        }
      });
    },
  
    generate() {
      if (!this.data.userImg) {
        tt.showToast({ title: "请先选择图片", icon: "none" });
        return;
      }
  
      this.setData({ loading: true });
  
      // ✅ 模拟上传（2 秒）
      setTimeout(() => {
        this.setData({ loading: false });
  
        tt.navigateTo({
          url:
            `/pages/result/result` +
            `?templateImg=${encodeURIComponent(this.data.templateImg)}` +
            `&userImg=${encodeURIComponent(this.data.userImg)}`
        });
      }, 2000);
    }
  });
  