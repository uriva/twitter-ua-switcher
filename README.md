# Twitter/X Windows Chrome User-Agent Switcher

A Manifest V3 Chrome extension that switches your User-Agent and Client Hints to **Windows Chrome** specifically on **Twitter / X** (`x.com` and `twitter.com`).

---

## Features

- **Dual-Layer Spoofing**:
  - **Network Layer (`declarativeNetRequest`)**: Modifies HTTP request headers (`User-Agent`, `sec-ch-ua`, `sec-ch-ua-mobile`, `sec-ch-ua-platform`, `sec-ch-ua-arch`, `sec-ch-ua-bitness`, etc.) before requests leave the browser.
  - **JavaScript DOM Layer (`MAIN` world content script)**: Spoofs `navigator.userAgent`, `navigator.appVersion`, `navigator.platform`, `navigator.oscpu`, and `navigator.userAgentData` (with `getHighEntropyValues()` support) at `document_start` before any page scripts execute.
- **Domain Targeted**: Only applies to `x.com`, `twitter.com`, `twimg.com`, and `t.co` without affecting any other websites.
- **Control Popup**: Clean dark-mode UI with on/off switch, live tab status indicator, user-agent display, one-click copy, and quick reload.
- **Badge Indicators**: Shows `WIN` badge in toolbar when active and `OFF` when disabled.

---

## Spoofed Profile Details

- **User-Agent**: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36`
- **Platform (`navigator.platform`)**: `Win32`
- **sec-ch-ua-platform**: `"Windows"`
- **sec-ch-ua-mobile**: `?0`
- **sec-ch-ua-arch**: `"x86"`
- **sec-ch-ua-bitness**: `"64"`

---

## Installation Instructions

1. Open Google Chrome.
2. Navigate to `chrome://extensions/` in the address bar.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** in the top-left corner.
5. Select the folder:
   ```
   /home/uri/twitter-ua-switcher
   ```
6. The extension is now installed and active!

---

## Verification

1. Open [https://x.com](https://x.com).
2. Open Chrome DevTools (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I`).
3. In the **Console** tab, run:
   ```javascript
   console.log({
     userAgent: navigator.userAgent,
     platform: navigator.platform,
     userAgentData: navigator.userAgentData
   });
   ```
4. In the **Network** tab, inspect any request to `x.com` to verify the request headers (`User-Agent` and `sec-ch-ua-platform: "Windows"`).
