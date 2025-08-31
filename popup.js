const textarea = document.getElementById("keywords");
const saveBtn = document.getElementById("saveBtn");

// 저장된 키워드 불러오기
chrome.storage.sync.get("keywords", (data) => {
  if (data.keywords) {
    textarea.value = data.keywords.join("\n");
  }
});

// 저장 버튼 클릭
saveBtn.addEventListener("click", () => {
  const keywords = textarea.value
    .split("\n")
    .map(k => k.trim())
    .filter(k => k);
  chrome.storage.sync.set({ keywords }, () => {
    alert("Success Saved!");
  });
});
