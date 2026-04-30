/**
 * Structify Chrome Extension - Background Script
 */

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Structify extension installed');
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_NOTES') {
    chrome.storage.local.get([`notes_${message.problemId}`], (result) => {
      sendResponse(result);
    });
    return true;
  }

  if (message.type === 'SAVE_NOTES') {
    chrome.storage.local.set({ [`notes_${message.problemId}`]: message.notes });
    sendResponse({ success: true });
    return true;
  }
});

// Add context menu for quick access
chrome.contextMenus?.create({
  title: 'Open Structify',
  contexts: ['all'],
  onclick: () => {
    chrome.tabs.create({ url: 'http://localhost:5173' });
  }
});