Page({
  data: {
    list: [
      {
        id: 1,
        title: "摸摸头",
        used: 4115,
        img: "https://dummyimage.com/600x400/ededed/666666&text=Template+1"
      },
      {
        id: 2,
        title: "咖波贴贴",
        used: 11663,
        img: "https://dummyimage.com/600x400/ededed/666666&text=Template+2"
      },
      {
        id: 3,
        title: "一起玩",
        used: 172,
        img: "https://dummyimage.com/600x400/ededed/666666&text=Template+3"
      },
      {
        id: 4,
        title: "踢球",
        used: 9375,
        img: "https://dummyimage.com/600x400/ededed/666666&text=Template+4"
      }
    ]
  },

  onTap(e) {
    const item = e.currentTarget.dataset.item;
  
    tt.navigateTo({
      url:
        `/pages/make/make` +
        `?title=${encodeURIComponent(item.title)}` +
        `&templateImg=${encodeURIComponent(item.img)}`
    });
  }
})


