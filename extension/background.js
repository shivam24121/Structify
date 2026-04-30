/**
 * Structify Chrome Extension - Background Script
 * Handles profile linking, contest alerts, and GitHub integration
 */

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Structify extension installed');
  
  // Set up context menu
  chrome.contextMenus.create({
    title: 'Open Structify',
    contexts: ['all'],
    onclick: () => {
      chrome.tabs.create({ url: 'popup.html' });
    }
  });
});

// Listen for messages from content script and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Handle profile data requests
  if (message.type === 'GET_PROFILES') {
    chrome.storage.local.get(['structify_profiles'], (result) => {
      sendResponse(result.structify_profiles || {});
    });
    return true;
  }

  if (message.type === 'SAVE_PROFILES') {
    chrome.storage.local.set({ structify_profiles: message.profiles });
    sendResponse({ success: true });
    return true;
  }

  // Handle GitHub push
  if (message.type === 'PUSH_TO_GITHUB') {
    handleGitHubPush(message.submission);
    sendResponse({ success: true });
    return true;
  }

  // Handle contest notifications
  if (message.type === 'CHECK_CONTESTS') {
    checkContestsAndNotify();
    return true;
  }
});

// GitHub push handler (requires GitHub token for full functionality)
async function handleGitHubPush(submission) {
  // Get GitHub token from storage
  chrome.storage.local.get(['structify_github_token'], async (result) => {
    const token = result.structify_github_token;
    
    if (!token) {
      // Show notification to set up GitHub
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.svg',
        title: 'Structify - GitHub Setup Required',
        message: 'Please link your GitHub account in the extension popup to enable code push.'
      }, (id) => {
        setTimeout(() => chrome.notifications.clear(id), 5000);
      });
      return;
    }

    // Create gist with submission code
    try {
      const response = await fetch('https://api.github.com/gists', {
        method: 'POST',
        headers: {
          'Authorization': `token ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          description: `Structify - ${submission.platform} solution: ${submission.problemName}`,
          public: false,
          files: {
            [`${submission.problemName.replace(/[^a-zA-Z0-9]/g, '_')}.js`]: {
              content: submission.code
            }
          }
        })
      });

      if (response.ok) {
        const gist = await response.json();
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.svg',
          title: 'Structify - Code Pushed!',
          message: `Solution pushed to GitHub: ${gist.html_url}`
        }, (id) => {
          setTimeout(() => chrome.notifications.clear(id), 8000);
        });
      } else {
        throw new Error('GitHub API error');
      }
    } catch (e) {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.svg',
        title: 'Structify - Push Failed',
        message: 'Could not push code to GitHub. Please check your token.'
      }, (id) => {
        setTimeout(() => chrome.notifications.clear(id), 5000);
      });
    }
  });
}

// Check for upcoming contests and send notifications
async function checkContestsAndNotify() {
  try {
    const response = await fetch('https://codeforces.com/api/contest.list?from=1&count=10');
    const data = await response.json();

    if (data.status === 'OK') {
      const upcoming = data.result.filter(c => c.phase === 'BEFORE');
      
      if (upcoming.length > 0) {
        const nextContest = upcoming[0];
        const startTime = new Date(nextContest.startTimeSeconds * 1000);
        
        // Check if contest is within 24 hours
        const hoursUntil = (startTime - new Date()) / (1000 * 60 * 60);
        
        if (hoursUntil > 0 && hoursUntil <= 24) {
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon48.svg',
            title: 'Structify - Contest Alert!',
            message: `${nextContest.name} starts in ${Math.round(hoursUntil)} hours!`
          }, (id) => {
            setTimeout(() => chrome.notifications.clear(id), 10000);
          });
        }
      }
    }
  } catch (e) {
    console.error('Contest check error:', e);
  }
}

// Periodic contest check (every 6 hours)
setInterval(checkContestsAndNotify, 6 * 60 * 60 * 1000);

// Handle alarm for contest reminders
chrome.alarms.create('contestCheck', { periodInMinutes: 60 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'contestCheck') {
    checkContestsAndNotify();
  }
});