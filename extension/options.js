/**
 * Structify Chrome Extension - Options Script
 */

// Default settings
const defaultSettings = {
  defaultAlgorithm: 'bubbleSort',
  defaultArraySize: '30',
  defaultSpeed: 'normal',
  showComplexity: true,
  enableSound: false,
  autoSave: true
};

// Load settings on page load
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  setupEventListeners();
});

function loadSettings() {
  chrome.storage.local.get('structifySettings', (result) => {
    const settings = result.structifySettings || defaultSettings;
    
    // Set select values
    document.getElementById('defaultAlgorithm').value = settings.defaultAlgorithm;
    document.getElementById('defaultArraySize').value = settings.defaultArraySize;
    document.getElementById('defaultSpeed').value = settings.defaultSpeed;
    
    // Set toggle states
    setToggleState('showComplexity', settings.showComplexity);
    setToggleState('enableSound', settings.enableSound);
    setToggleState('autoSave', settings.autoSave);
  });
}

function setToggleState(id, enabled) {
  const toggle = document.getElementById(id);
  if (enabled) {
    toggle.classList.add('active');
    toggle.setAttribute('data-enabled', 'true');
  } else {
    toggle.classList.remove('active');
    toggle.setAttribute('data-enabled', 'false');
  }
}

function setupEventListeners() {
  // Select changes
  document.getElementById('defaultAlgorithm').addEventListener('change', saveSettings);
  document.getElementById('defaultArraySize').addEventListener('change', saveSettings);
  document.getElementById('defaultSpeed').addEventListener('change', saveSettings);
  
  // Toggle clicks
  document.querySelectorAll('.toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const enabled = toggle.getAttribute('data-enabled') === 'true';
      toggle.setAttribute('data-enabled', !enabled);
      toggle.classList.toggle('active');
      saveSettings();
    });
  });
  
  // Button actions
  document.getElementById('exportData').addEventListener('click', exportSettings);
  document.getElementById('importData').addEventListener('click', importSettings);
  document.getElementById('resetData').addEventListener('click', resetSettings);
}

function saveSettings() {
  const settings = {
    defaultAlgorithm: document.getElementById('defaultAlgorithm').value,
    defaultArraySize: document.getElementById('defaultArraySize').value,
    defaultSpeed: document.getElementById('defaultSpeed').value,
    showComplexity: document.getElementById('showComplexity').getAttribute('data-enabled') === 'true',
    enableSound: document.getElementById('enableSound').getAttribute('data-enabled') === 'true',
    autoSave: document.getElementById('autoSave').getAttribute('data-enabled') === 'true'
  };
  
  chrome.storage.local.set({ structifySettings: settings }, () => {
    console.log('Settings saved');
  });
}

function exportSettings() {
  chrome.storage.local.get('structifySettings', (result) => {
    const settings = result.structifySettings || defaultSettings;
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'structify-settings.json';
    a.click();
    
    URL.revokeObjectURL(url);
  });
}

function importSettings() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  
  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const settings = JSON.parse(event.target.result);
        chrome.storage.local.set({ structifySettings: settings }, () => {
          loadSettings();
          alert('Settings imported successfully!');
        });
      } catch (err) {
        alert('Invalid settings file');
      }
    };
    
    reader.readAsText(file);
  });
  
  input.click();
}

function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to defaults?')) {
    chrome.storage.local.set({ structifySettings: defaultSettings }, () => {
      loadSettings();
      alert('Settings reset to defaults');
    });
  }
}