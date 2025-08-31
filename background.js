chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.alert) {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png", // 확장 아이콘 파일 필요
      title: "Text alarm",
      message: message.alert
    });
  }
});
