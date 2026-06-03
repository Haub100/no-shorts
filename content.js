const CLASS = 'no-shorts';

function applyState(enabled) {
  if (enabled) {
    document.documentElement.classList.add(CLASS);
  } else {
    document.documentElement.classList.remove(CLASS);
  }
}

// Apply optimistically before the async storage read resolves to avoid a flash of Shorts.
applyState(true);

chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  applyState(enabled);
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'toggle') {
    applyState(msg.enabled);
  }
});

// YouTube is a SPA — re-apply after navigations that swap content without a full reload.
// The yt-navigate-finish event fires after each SPA navigation.
window.addEventListener('yt-navigate-finish', () => {
  chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
    applyState(enabled);
  });
});
