(function() {
  'use strict';

  function syncState() {
    chrome.storage.local.get({ enabled: true }, (res) => {
      window.dispatchEvent(
        new CustomEvent('__TWITTER_UA_TOGGLE__', {
          detail: { enabled: res.enabled }
        })
      );
    });
  }

  // Initial sync
  syncState();

  // Listen for changes from storage
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.enabled !== undefined) {
      window.dispatchEvent(
        new CustomEvent('__TWITTER_UA_TOGGLE__', {
          detail: { enabled: changes.enabled.newValue }
        })
      );
    }
  });

  // Listen for direct messages from popup
  chrome.runtime.onMessage.addListener((message) => {
    if (message && message.type === 'STATUS_CHECK') {
      return Promise.resolve({ success: true });
    }
  });
})();
