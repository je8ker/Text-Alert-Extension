let targetTexts = [];

// 저장된 키워드 불러오기
chrome.storage.sync.get("keywords", (data) => {
  if (data.keywords) targetTexts = data.keywords;
});

// storage 변경 감지
chrome.storage.onChanged.addListener((changes) => {
  if (changes.keywords) targetTexts = changes.keywords.newValue;
});

// 중복 알림 방지를 위한 Set
let alertedTexts = new Set();

// DOM 변화 감시
const observer = new MutationObserver(() => {
  const bodyText = document.body.innerText;
  targetTexts.forEach(text => {
    if (bodyText.includes(text) && !alertedTexts.has(text)) {
      alert(`Found: ${text}`);
      alertedTexts.add(text); // 중복 알림 방지
    }
  });
});

// body 하위 모든 DOM 변화 감지
observer.observe(document.body, { childList: true, subtree: true });

// 초기 로딩 시도 감지
targetTexts.forEach(text => {
  if (document.body.innerText.includes(text)) {
    alert(`발견됨: ${text}`);
    alertedTexts.add(text);
  }
});
