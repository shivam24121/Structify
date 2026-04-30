/**
 * Structify Chrome Extension - Popup Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // Load stats from storage
  chrome.storage.local.get(null, (items) => {
    let problemsCount = 0;
    let notesCount = 0;
    
    for (const key in items) {
      if (key.startsWith('structify_problem_')) {
        problemsCount++;
      }
      if (key.startsWith('notes_')) {
        notesCount++;
      }
    }
    
    document.getElementById('problemsCount').textContent = problemsCount;
    document.getElementById('notesCount').textContent = notesCount;
  });

  // Open web app button
  document.getElementById('openWebApp').addEventListener('click', () => {
    chrome.tabs.create({ url: 'http://localhost:5173' });
  });

  // Open patterns button
  document.getElementById('openPatterns').addEventListener('click', () => {
    chrome.tabs.create({ url: 'http://localhost:5173/patterns' });
  });
});