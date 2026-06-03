const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

function updateUI(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled ? 'Shorts are hidden' : 'Shorts are visible';
  status.className = 'status ' + (enabled ? 'on' : 'off');
}

chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  updateUI(enabled);
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ enabled });
  updateUI(enabled);

  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (tab?.id) {
      chrome.tabs.sendMessage(tab.id, { type: 'toggle', enabled });
    }
  });
});
