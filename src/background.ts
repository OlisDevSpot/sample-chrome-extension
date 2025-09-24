chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'CUSTOM') {
    console.log('Page loaded:', msg.url);
    // Do something with background privileges
  }

  return true;
});

chrome.action.onClicked.addListener(tab => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id! },
    func: () => {
      alert('Hello from background.js!');
    }
  })
});