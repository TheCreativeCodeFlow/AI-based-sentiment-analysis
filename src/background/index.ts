console.log('Background service worker loaded');

chrome.runtime.onInstalled.addListener(() => {
    console.log('Reddit Sentiment Analysis Extension installed');
});
