/**
 * Structify Chrome Extension - Content Script
 * Detects problem pages and provides pattern suggestions
 */

// Pattern keywords mapping (same as web app)
const PATTERN_KEYWORDS = {
  'Sliding Window': {
    keywords: ['subarray', 'substring', 'consecutive', 'window', 'k consecutive', 'maximum sum', 'minimum average', 'longest substring with', 'at most k distinct'],
    weight: 1,
  },
  'Two Pointers': {
    keywords: ['sorted array', 'pair sum', 'two sum', 'remove duplicates', 'merge sorted', 'squared sorted', '3 sum', '4 sum'],
    weight: 1,
  },
  'Binary Search': {
    keywords: ['search', 'find', 'minimum', 'maximum', 'peak', 'mountain', 'rotated array', 'sqrt', 'divide'],
    weight: 1,
  },
  'Prefix Sum': {
    keywords: ['subarray sum', 'range sum', 'continuous subarray', 'sum equals k', 'modulo'],
    weight: 1,
  },
  'Dynamic Programming': {
    keywords: ['maximum', 'minimum', 'longest', 'shortest', 'optimal', 'ways', 'count', 'distinct ways', 'unique paths', 'knapsack', 'edit distance', 'lcs'],
    weight: 1,
  },
  'Graph - BFS/DFS': {
    keywords: ['connected', 'components', 'island', 'flood fill', 'traverse', 'path', 'reachable', 'number of islands', 'max area'],
    weight: 1,
  },
  'Tree - DFS': {
    keywords: ['tree', 'binary tree', 'root', 'leaf', 'path sum', 'max depth', 'inorder', 'preorder', 'postorder', 'validate bst'],
    weight: 1,
  },
  'Linked List': {
    keywords: ['linked list', 'cycle', 'detect cycle', 'reverse list', 'merge list', 'intersection'],
    weight: 1,
  },
  'Backtracking': {
    keywords: ['permutation', 'combination', 'subset', 'generate', 'all possible', 'n queens'],
    weight: 1,
  },
  'Greedy': {
    keywords: ['interval', 'schedule', 'activity', 'meeting', 'jump', 'gas station'],
    weight: 1,
  },
};

// Detect patterns from problem description
function detectPatterns(description) {
  const lowerDesc = description.toLowerCase();
  const scores = [];

  for (const [pattern, data] of Object.entries(PATTERN_KEYWORDS)) {
    let score = 0;
    const matchedKeywords = [];

    for (const keyword of data.keywords) {
      if (lowerDesc.includes(keyword.toLowerCase())) {
        score += data.weight;
        matchedKeywords.push(keyword);
      }
    }

    if (score > 0) {
      scores.push({
        pattern,
        score,
        matchedKeywords,
        confidence: Math.min(score * 20, 100),
      });
    }
  }

  scores.sort((a, b) => b.score - a.score);
  return scores.slice(0, 3);
}

// Detect nested loops in code
function detectNestedLoops(code) {
  const forWhilePattern = /(for|while)\s*\(/g;
  let count = 0;
  let match;
  const lines = code.split('\n');
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('for') || trimmed.startsWith('while')) {
      count++;
    }
  }
  
  return count;
}

// Create and inject UI elements
function injectUI(problemTitle, problemDescription) {
  // Remove existing UI if any
  const existing = document.getElementById('structify-panel');
  if (existing) existing.remove();

  // Detect patterns
  const fullText = `${problemTitle} ${problemDescription}`;
  const patterns = detectPatterns(fullText);

  // Create panel
  const panel = document.createElement('div');
  panel.id = 'structify-panel';
  panel.innerHTML = `
    <div class="structify-header">
      <span class="structify-logo">Structify</span>
      <span class="structify-badge">Extension</span>
    </div>
    ${patterns.length > 0 ? `
      <div class="structify-section">
        <h4>Suggested Patterns</h4>
        <div class="structify-patterns">
          ${patterns.map(p => `
            <div class="structify-pattern">
              <span class="pattern-name">${p.pattern}</span>
              <span class="pattern-confidence">${p.confidence}%</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
    <div class="structify-section">
      <h4>Quick Notes</h4>
      <textarea id="structify-notes" placeholder="Write your notes here..."></textarea>
      <button id="structify-save-notes" class="structify-btn">Save Notes</button>
    </div>
  `;

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #structify-panel {
      position: fixed;
      right: 20px;
      top: 100px;
      width: 280px;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 8px;
      z-index: 10000;
      font-family: 'Inter', sans-serif;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    .structify-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #334155;
    }
    .structify-logo {
      font-weight: 700;
      background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .structify-badge {
      font-size: 10px;
      background: #334155;
      padding: 2px 8px;
      border-radius: 10px;
      color: #94a3b8;
    }
    .structify-section {
      padding: 16px;
      border-bottom: 1px solid #334155;
    }
    .structify-section:last-child {
      border-bottom: none;
    }
    .structify-section h4 {
      font-size: 12px;
      color: #94a3b8;
      margin: 0 0 12px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .structify-patterns {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .structify-pattern {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: #0f172a;
      border-radius: 6px;
    }
    .pattern-name {
      font-size: 13px;
      color: #f1f5f9;
    }
    .pattern-confidence {
      font-size: 12px;
      color: #0ea5e9;
      font-weight: 600;
    }
    #structify-notes {
      width: 100%;
      height: 80px;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 6px;
      padding: 8px;
      color: #f1f5f9;
      font-size: 13px;
      resize: none;
      margin-bottom: 8px;
    }
    #structify-notes:focus {
      outline: none;
      border-color: #0ea5e9;
    }
    .structify-btn {
      width: 100%;
      padding: 8px;
      background: #0ea5e9;
      border: none;
      border-radius: 6px;
      color: white;
      font-size: 13px;
      cursor: pointer;
      transition: background 0.2s;
    }
    .structify-btn:hover {
      background: #0284c7;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(panel);

  // Save notes functionality
  document.getElementById('structify-save-notes')?.addEventListener('click', () => {
    const notes = document.getElementById('structify-notes')?.value;
    if (notes) {
      // Get current problem URL
      const problemId = window.location.pathname;
      chrome.storage.local.set({ [`notes_${problemId}`]: notes });
      alert('Notes saved!');
    }
  });
}

// Initialize on page load
function init() {
  // Wait for page to load
  setTimeout(() => {
    // Try to find problem title
    let problemTitle = '';
    let problemDescription = '';

    // LeetCode
    const leetCodeTitle = document.querySelector('[data-cy="question-title"]');
    if (leetCodeTitle) {
      problemTitle = leetCodeTitle.textContent;
    }

    // Codeforces
    const cfTitle = document.querySelector('.problem-title');
    if (cfTitle) {
      problemTitle = cfTitle.textContent;
    }

    // GeeksForGeeks
    const gfgTitle = document.querySelector('.problem-title');
    if (gfgTitle) {
      problemTitle = gfgTitle.textContent;
    }

    if (problemTitle) {
      injectUI(problemTitle, problemDescription);
    }
  }, 2000);
}

// Run on page load
init();

// Listen for URL changes (for SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    init();
  }
}).observe(document, { subtree: true, childList: true });

// ============================================
// GitHub Code Push Feature
// ============================================

// Detect code submission and offer GitHub push
function detectCodeSubmission() {
  // Look for submit buttons and code editors
  const submitButtons = document.querySelectorAll('button');
  const codeEditors = document.querySelectorAll('pre, code, .code-editor, textarea');
  
  for (const btn of submitButtons) {
    const text = btn.textContent.toLowerCase();
    if (text.includes('submit') || text.includes('run') || text.includes('submit')) {
      btn.addEventListener('click', async () => {
        // Wait for submission to complete
        setTimeout(async () => {
          await captureAndOfferPush();
        }, 3000);
      });
    }
  }
}

// Capture code from various platforms
function captureCode() {
  let code = '';
  let problemName = '';
  
  // LeetCode
  const leetCodeEditor = document.querySelector('.monaco-editor');
  const leetCodeTitle = document.querySelector('[data-cy="question-title"]');
  if (leetCodeEditor) {
    // Try to get code from Monaco editor
    const lines = leetCodeEditor.querySelectorAll('.view-line');
    code = Array.from(lines).map(l => l.textContent).join('\n');
    problemName = leetCodeTitle?.textContent || 'leetcode-problem';
  }
  
  // Codeforces
  const cfCode = document.querySelector('.code-editor .ace_content');
  const cfTitle = document.querySelector('.problem-title');
  if (cfCode) {
    code = cfCode.textContent;
    problemName = cfTitle?.textContent || 'codeforces-problem';
  }
  
  // GeeksForGeeks
  const gfgCode = document.querySelector('.code-textarea');
  const gfgTitle = document.querySelector('.problem-title');
  if (gfgCode) {
    code = gfgCode.value;
    problemName = gfgTitle?.textContent || 'gfg-problem';
  }
  
  return { code, problemName: problemName.trim() };
}

// Offer to push code to GitHub
async function captureAndOfferPush() {
  const { code, problemName } = captureCode();
  
  if (!code || code.length < 10) return;
  
  // Save submission for later push
  const submission = {
    code,
    problemName,
    timestamp: Date.now(),
    platform: getCurrentPlatform()
  };
  
  // Store for popup to access
  chrome.storage.local.set({ structify_lastSubmission: submission });
  
  // Show notification
  showPushNotification(submission);
}

function getCurrentPlatform() {
  const url = window.location.hostname;
  if (url.includes('leetcode')) return 'leetcode';
  if (url.includes('codeforces')) return 'codeforces';
  if (url.includes('geeksforgeeks')) return 'gfg';
  return 'unknown';
}

function showPushNotification(submission) {
  // Create a floating notification
  const existing = document.getElementById('structify-push-notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.id = 'structify-push-notification';
  notification.innerHTML = `
    <div class="structify-notif-content">
      <span>Code submitted! Want to push to GitHub?</span>
      <button id="structify-push-now">Push Now</button>
      <button id="structify-push-later">Later</button>
    </div>
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    #structify-push-notification {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #1e293b;
      border: 1px solid #0ea5e9;
      border-radius: 8px;
      padding: 12px 16px;
      z-index: 10000;
      font-family: 'Inter', sans-serif;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    .structify-notif-content {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #f1f5f9;
      font-size: 13px;
    }
    #structify-push-now {
      background: #0ea5e9;
      border: none;
      border-radius: 4px;
      color: white;
      padding: 6px 12px;
      cursor: pointer;
      font-size: 12px;
    }
    #structify-push-later {
      background: transparent;
      border: 1px solid #334155;
      border-radius: 4px;
      color: #94a3b8;
      padding: 6px 12px;
      cursor: pointer;
      font-size: 12px;
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(notification);
  
  document.getElementById('structify-push-now')?.addEventListener('click', () => {
    notification.remove();
    // Trigger GitHub push via message
    chrome.runtime.sendMessage({ type: 'PUSH_TO_GITHUB', submission });
  });
  
  document.getElementById('structify-push-later')?.addEventListener('click', () => {
    notification.remove();
  });
  
  // Auto-remove after 10 seconds
  setTimeout(() => notification.remove(), 10000);
}

// Initialize code capture
detectCodeSubmission();