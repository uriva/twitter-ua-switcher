document.addEventListener('DOMContentLoaded', async () => {
  const toggleSwitch = document.getElementById('toggleSwitch');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const tabStatusCard = document.getElementById('tabStatusCard');
  const tabStatusText = document.getElementById('tabStatusText');
  const copyBtn = document.getElementById('copyBtn');
  const copyLabel = document.getElementById('copyLabel');
  const uaString = document.getElementById('uaString');
  const openXBtn = document.getElementById('openXBtn');
  const reloadTabBtn = document.getElementById('reloadTabBtn');

  // Load stored state
  const { enabled = true } = await chrome.storage.local.get({ enabled: true });
  updateUIState(enabled);

  // Toggle switch listener
  toggleSwitch.addEventListener('change', async (e) => {
    const isEnabled = e.target.checked;
    await chrome.storage.local.set({ enabled: isEnabled });
    updateUIState(isEnabled);
  });

  function updateUIState(isEnabled) {
    toggleSwitch.checked = isEnabled;
    if (isEnabled) {
      statusDot.classList.remove('inactive');
      statusText.textContent = 'Active';
      statusText.style.color = '#ffffff';
    } else {
      statusDot.classList.add('inactive');
      statusText.textContent = 'Disabled';
      statusText.style.color = '#71767b';
    }
  }

  // Check active tab
  try {
    const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (activeTab && activeTab.url) {
      const url = new URL(activeTab.url);
      const isTargetDomain =
        url.hostname === 'x.com' ||
        url.hostname.endsWith('.x.com') ||
        url.hostname === 'twitter.com' ||
        url.hostname.endsWith('.twitter.com');

      if (isTargetDomain) {
        tabStatusCard.classList.add('active-tab');
        tabStatusText.textContent = `Target matched: ${url.hostname}`;
      } else {
        tabStatusCard.classList.remove('active-tab');
        tabStatusText.textContent = 'Ready (applies on x.com & twitter.com)';
      }
    } else {
      tabStatusText.textContent = 'Ready (applies on x.com & twitter.com)';
    }
  } catch (err) {
    tabStatusText.textContent = 'Ready (applies on x.com & twitter.com)';
  }

  // Copy User-Agent button
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(uaString.textContent.trim());
      copyLabel.textContent = 'Copied!';
      setTimeout(() => {
        copyLabel.textContent = 'Copy';
      }, 1500);
    } catch (e) {
      copyLabel.textContent = 'Error';
    }
  });

  // Open X.com button
  openXBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://x.com' });
  });

  // Reload current tab button
  reloadTabBtn.addEventListener('click', async () => {
    const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (activeTab && activeTab.id) {
      chrome.tabs.reload(activeTab.id);
    }
  });
});
