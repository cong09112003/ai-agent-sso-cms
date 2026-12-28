const STORAGE_KEY = 'webview';
// "; wv" is what Android System WebView sends; "SSOCMSApp" is the token our own app can append (needed on iOS)
const USER_AGENT_PATTERN = /;\s*wv\b|SSOCMSApp/;

// ?webview=1 turns WebView mode on for the browser session, ?webview=0 turns it off
const isWebView = () => {
    const param = new URLSearchParams(window.location.search).get('webview');
    try {
        if (param === '1') sessionStorage.setItem(STORAGE_KEY, '1');
        if (param === '0') sessionStorage.removeItem(STORAGE_KEY);
        if (sessionStorage.getItem(STORAGE_KEY) === '1') return true;
    } catch (e) {
        // storage is blocked in this WebView: fall back to the URL and the user agent
    }
    return param === '1' || USER_AGENT_PATTERN.test(window.navigator.userAgent);
};

// Call once before the app renders: the router may drop the query string afterwards
export const initWebView = () => {
    if (isWebView()) document.documentElement.classList.add('is-webview');
};
