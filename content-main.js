(function() {
  'use strict';

  if (window.__TWITTER_UA_SPOOFED__) return;
  window.__TWITTER_UA_SPOOFED__ = true;

  const SPOOFED_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36';
  const SPOOFED_APP_VERSION = '5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36';
  const SPOOFED_PLATFORM = 'Win32';
  const SPOOFED_OSCPU = 'Windows NT 10.0; Win64; x64';

  const SPOOFED_BRANDS = Object.freeze([
    { brand: 'Not(A:Brand', version: '99' },
    { brand: 'Google Chrome', version: '133' },
    { brand: 'Chromium', version: '133' }
  ]);

  const SPOOFED_FULL_VERSION_LIST = Object.freeze([
    { brand: 'Not(A:Brand', version: '99.0.0.0' },
    { brand: 'Google Chrome', version: '133.0.6943.127' },
    { brand: 'Chromium', version: '133.0.6943.127' }
  ]);

  const SPOOFED_HIGH_ENTROPY = {
    architecture: 'x86',
    bitness: '64',
    brands: SPOOFED_BRANDS,
    fullVersionList: SPOOFED_FULL_VERSION_LIST,
    mobile: false,
    model: '',
    platform: 'Windows',
    platformVersion: '15.0.0',
    uaFullVersion: '133.0.6943.127',
    wow64: false
  };

  const originalDescriptors = {
    userAgent: Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgent'),
    appVersion: Object.getOwnPropertyDescriptor(Navigator.prototype, 'appVersion'),
    platform: Object.getOwnPropertyDescriptor(Navigator.prototype, 'platform'),
    userAgentData: Object.getOwnPropertyDescriptor(Navigator.prototype, 'userAgentData')
  };

  function mockProperty(proto, prop, value) {
    try {
      const getter = function() {
        return value;
      };
      Object.defineProperty(getter, 'name', { value: `get ${prop}`, configurable: true });
      getter.toString = () => `function get ${prop}() { [native code] }`;

      Object.defineProperty(proto, prop, {
        get: getter,
        set: undefined,
        enumerable: true,
        configurable: true
      });
    } catch (e) {
      try {
        Object.defineProperty(navigator, prop, {
          get: () => value,
          configurable: true
        });
      } catch (err) {}
    }
  }

  const mockUserAgentData = {
    brands: SPOOFED_BRANDS,
    mobile: false,
    platform: 'Windows',
    getHighEntropyValues: function(hints) {
      return new Promise((resolve) => {
        const result = {
          brands: SPOOFED_BRANDS,
          mobile: false,
          platform: 'Windows'
        };
        if (Array.isArray(hints)) {
          hints.forEach((hint) => {
            if (hint in SPOOFED_HIGH_ENTROPY) {
              result[hint] = SPOOFED_HIGH_ENTROPY[hint];
            }
          });
        }
        resolve(result);
      });
    },
    toJSON: function() {
      return {
        brands: SPOOFED_BRANDS,
        mobile: false,
        platform: 'Windows'
      };
    }
  };

  mockUserAgentData.getHighEntropyValues.toString = () => 'function getHighEntropyValues() { [native code] }';
  mockUserAgentData.toJSON.toString = () => 'function toJSON() { [native code] }';

  function applySpoof() {
    mockProperty(Navigator.prototype, 'userAgent', SPOOFED_UA);
    mockProperty(Navigator.prototype, 'appVersion', SPOOFED_APP_VERSION);
    mockProperty(Navigator.prototype, 'platform', SPOOFED_PLATFORM);
    mockProperty(Navigator.prototype, 'oscpu', SPOOFED_OSCPU);
    mockProperty(Navigator.prototype, 'userAgentData', mockUserAgentData);
  }

  function restoreOriginal() {
    for (const [prop, desc] of Object.entries(originalDescriptors)) {
      if (desc) {
        try {
          Object.defineProperty(Navigator.prototype, prop, desc);
        } catch (e) {}
      }
    }
  }

  applySpoof();

  window.addEventListener('__TWITTER_UA_TOGGLE__', (event) => {
    if (event.detail && event.detail.enabled === false) {
      restoreOriginal();
    } else if (event.detail && event.detail.enabled === true) {
      applySpoof();
    }
  });
})();
