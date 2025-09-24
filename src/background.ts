chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'CUSTOM') {
    console.log('Page loaded:', msg.url);
    // Do something with background privileges
  }

  return undefined;
});

chrome.action.onClicked.addListener(tab => {
  console.log("HI!!")
  chrome.scripting.executeScript({
    target: { tabId: tab.id! },
    func: () => {
      alert('Hello from background.js!');
    }
  })
});