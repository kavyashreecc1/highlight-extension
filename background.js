// background.js

// Service worker starts running when the extension is loaded
console.log("Website Highlight Saver extension background service worker running");

// Optional: Listen for messages from content.js or popup.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "log") {
    console.log("Message from extension:", message.data);
    sendResponse({ status: "received" });
  }
});
