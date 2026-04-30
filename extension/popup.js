/**
 * Structify Chrome Extension - Popup Script
 * Handles Codeforces, LeetCode, GFG, and GitHub integrations
 */

// Platform configurations
const PLATFORMS = {
  codeforces: {
    name: 'Codeforces',
    icon: '🏆',
    color: '#fff',
    bgColor: '#1a1a2e',
    api: 'https://codeforces.com/api/',
    getStats: async (handle) => {
      try {
        const response = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`);
        const data = await response.json();
        if (data.status === 'OK' && data.result[0]) {
          const user = data.result[0];
          return {
            handle: user.handle,
            rating: user.rating || 'Unrated',
            maxRating: user.maxRating || 'Unrated',
            rank: user.rank || 'Newbie',
            problems: user.maxRating ? Math.floor(user.maxRating / 100) : 0
          };
        }
      } catch (e) {
        console.error('Codeforces API error:', e);
      }
      return null;
    }
  },
  leetcode: {
    name: 'LeetCode',
    icon: '💻',
    color: '#ffa116',
    bgColor: '#1a1a2e',
    getStats: async (username) => {
      try {
        const response = await fetch('https://leetcode.com/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: `query { matchedUser(username: "${username}") { username submitStats { acSubmissionNum { count } } } }`
          })
        });
        const data = await response.json();
        if (data.data?.matchedUser) {
          const user = data.data.matchedUser;
          const solved = user.submitStats.acSubmissionNum.find(s => s.difficulty === 'Easy')?.count || 0;
          const medium = user.submitStats.acSubmissionNum.find(s => s.difficulty === 'Medium')?.count || 0;
          const hard = user.submitStats.acSubmissionNum.find(s => s.difficulty === 'Hard')?.count || 0;
          return {
            handle: user.username,
            easy: solved,
            medium: medium,
            hard: hard,
            total: solved + medium + hard
          };
        }
      } catch (e) {
        console.error('LeetCode API error:', e);
      }
      return null;
    }
  },
  gfg: {
    name: 'GeeksForGeeks',
    icon: '📚',
    color: '#0c9c58',
    bgColor: '#1a1a2e',
    getStats: async (username) => {
      return { handle: username, total: 0, school: 0, basic: 0, easy: 0, medium: 0, hard: 0 };
    }
  },
  github: {
    name: 'GitHub',
    icon: '🐙',
    color: '#fff',
    bgColor: '#1a1a2e',
    getStats: async (username) => {
      try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (response.ok) {
          const user = await response.json();
          return {
            handle: user.login,
            name: user.name,
            repos: user.public_repos,
            followers: user.followers,
            following: user.following
          };
        }
      } catch (e) {
        console.error('GitHub API error:', e);
      }
      return null;
    }
  }
};

let currentPlatform = null;
let linkedProfiles = {};
let lastSubmission = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadProfiles();
  await loadContests();
  setupEventListeners();
});

async function loadProfiles() {
  chrome.storage.local.get(['structify_profiles', 'structify_lastSubmission'], (result) => {
    linkedProfiles = result.structify_profiles || {};
    lastSubmission = result.structify_lastSubmission || null;
    renderProfiles();
    updateGitHubButton();
  });
}

function renderProfiles() {
  const container = document.getElementById('profilesContainer');
  const profiles = Object.keys(linkedProfiles);
  
  if (profiles.length === 0) {
    container.innerHTML = '<div class="loading">No profiles linked. Click "Link New Profile" to connect your accounts.</div>';
    return;
  }
  
  let html = '';
  for (const platform of profiles) {
    const profile = linkedProfiles[platform];
    const config = PLATFORMS[platform];
    
    html += `
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-info">
            <div class="profile-icon" style="background:${config.bgColor};">${config.icon}</div>
            <div>
              <div class="profile-name">${config.name}</div>
              <div class="profile-handle">@${profile.handle}</div>
            </div>
          </div>
          <button class="unlink-btn" data-platform="${platform}">Unlink</button>
        </div>
        <div class="profile-stats">
          ${renderProfileStats(platform, profile)}
        </div>
      </div>
    `;
  }
  
  container.innerHTML = html;
}

function renderProfileStats(platform, profile) {
  switch (platform) {
    case 'codeforces':
      return `
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.rating || 'N/A'}</div>
          <div class="profile-stat-label">Rating</div>
        </div>
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.rank || 'N/A'}</div>
          <div class="profile-stat-label">Rank</div>
        </div>
      `;
    case 'leetcode':
      return `
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.total || 0}</div>
          <div class="profile-stat-label">Solved</div>
        </div>
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.easy || 0}/${profile.medium || 0}/${profile.hard || 0}</div>
          <div class="profile-stat-label">E/M/H</div>
        </div>
      `;
    case 'gfg':
      return `
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.total || 0}</div>
          <div class="profile-stat-label">Solved</div>
        </div>
      `;
    case 'github':
      return `
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.repos || 0}</div>
          <div class="profile-stat-label">Repos</div>
        </div>
        <div class="profile-stat">
          <div class="profile-stat-value">${profile.followers || 0}</div>
          <div class="profile-stat-label">Followers</div>
        </div>
      `;
    default:
      return '';
  }
}

async function loadContests() {
  const container = document.getElementById('contestsContainer');
  
  try {
    const response = await fetch('https://codeforces.com/api/contest.list?from=1&count=5');
    const data = await response.json();
    
    if (data.status === 'OK') {
      const upcoming = data.result.filter(c => c.phase === 'BEFORE').slice(0, 3);
      
      if (upcoming.length > 0) {
        let html = '';
        for (const contest of upcoming) {
          const startTime = new Date(contest.startTimeSeconds * 1000);
          html += `<div class="contest-alert"><div class="contest-name">${contest.name}</div><div class="contest-time">${formatDate(startTime)}</div></div>`;
        }
        container.innerHTML = html;
        return;
      }
    }
  } catch (e) {
    console.error('Contest fetch error:', e);
  }
  
  container.innerHTML = '<div class="loading">No upcoming contests</div>';
}

function formatDate(date) {
  const now = new Date();
  const diff = date - now;
  if (diff < 0) return 'Started';
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `In ${days}d ${hours}h`;
  return `In ${hours}h`;
}

function setupEventListeners() {
  document.getElementById('openWebApp').addEventListener('click', () => {
    chrome.tabs.create({ url: 'index.html' });
  });
  
  document.getElementById('linkProfile').addEventListener('click', () => {
    document.getElementById('linkModal').classList.add('show');
  });
  
  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('linkModal').classList.remove('show');
  });
  
  document.querySelectorAll('.platform-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.platform-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPlatform = btn.dataset.platform;
      const config = PLATFORMS[currentPlatform];
      document.getElementById('handleLabel').textContent = `${config.name} Username`;
      document.getElementById('handleInput').style.display = 'block';
      document.getElementById('saveProfile').style.display = 'block';
    });
  });
  
  document.getElementById('saveProfile').addEventListener('click', async () => {
    const handle = document.getElementById('profileHandle').value.trim();
    if (!handle || !currentPlatform) {
      showToast('Please select a platform and enter username');
      return;
    }
    
    const config = PLATFORMS[currentPlatform];
    const stats = await config.getStats(handle);
    
    if (stats) {
      linkedProfiles[currentPlatform] = stats;
      chrome.storage.local.set({ structify_profiles: linkedProfiles }, () => {
        renderProfiles();
        document.getElementById('linkModal').classList.remove('show');
        document.getElementById('profileHandle').value = '';
        showToast(`${config.name} profile linked!`);
      });
    } else {
      showToast('Could not find profile. Please check the username.');
    }
  });
  
  document.getElementById('profilesContainer').addEventListener('click', (e) => {
    if (e.target.classList.contains('unlink-btn')) {
      const platform = e.target.dataset.platform;
      delete linkedProfiles[platform];
      chrome.storage.local.set({ structify_profiles: linkedProfiles }, () => {
        renderProfiles();
        showToast('Profile unlinked');
      });
    }
  });
  
  document.getElementById('linkGitHub').addEventListener('click', () => {
    document.getElementById('linkModal').classList.add('show');
    document.querySelector('[data-platform="github"]').click();
  });
  
  document.getElementById('pushCode').addEventListener('click', async () => {
    if (!lastSubmission) {
      showToast('No submission to push');
      return;
    }
    if (!linkedProfiles.github) {
      showToast('Please link GitHub first');
      return;
    }
    showToast('GitHub integration coming soon!');
  });
  
  document.getElementById('refreshData').addEventListener('click', async () => {
    for (const platform of Object.keys(linkedProfiles)) {
      const config = PLATFORMS[platform];
      const profile = linkedProfiles[platform];
      const stats = await config.getStats(profile.handle);
      if (stats) {
        linkedProfiles[platform] = { ...linkedProfiles[platform], ...stats };
      }
    }
    chrome.storage.local.set({ structify_profiles: linkedProfiles }, () => {
      renderProfiles();
      showToast('Data refreshed!');
    });
  });
}

function updateGitHubButton() {
  const pushBtn = document.getElementById('pushCode');
  if (linkedProfiles.github && lastSubmission) {
    pushBtn.style.display = 'block';
  } else {
    pushBtn.style.display = 'none';
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SAVE_SUBMISSION') {
    lastSubmission = message.submission;
    chrome.storage.local.set({ structify_lastSubmission: lastSubmission }, () => {
      updateGitHubButton();
    });
  }
});