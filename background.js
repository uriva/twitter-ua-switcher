const RULESET_ID = 'ruleset_1';

function updateBadge(enabled) {
  if (enabled) {
    chrome.action.setBadgeText({ text: 'WIN' });
    chrome.action.setBadgeBackgroundColor({ color: '#1D9BF0' });
  } else {
    chrome.action.setBadgeText({ text: 'OFF' });
    chrome.action.setBadgeBackgroundColor({ color: '#71767B' });
  }
}

async function applyRulesetState(enabled) {
  try {
    if (enabled) {
      await chrome.declarativeNetRequest.updateEnabledRulesets({
        enableRulesetIds: [RULESET_ID]
      });
    } else {
      await chrome.declarativeNetRequest.updateEnabledRulesets({
        disableRulesetIds: [RULESET_ID]
      });
    }
  } catch (err) {
    console.error('Failed to update declarativeNetRequest ruleset:', err);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.local.get({ enabled: true });
  await applyRulesetState(data.enabled);
  updateBadge(data.enabled);
});

chrome.runtime.onStartup.addListener(async () => {
  const data = await chrome.storage.local.get({ enabled: true });
  await applyRulesetState(data.enabled);
  updateBadge(data.enabled);
});

chrome.storage.onChanged.addListener(async (changes, area) => {
  if (area === 'local' && changes.enabled !== undefined) {
    const isEnabled = changes.enabled.newValue;
    await applyRulesetState(isEnabled);
    updateBadge(isEnabled);
  }
});
