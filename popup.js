document.getElementById("autofillBtn").addEventListener("click", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: "autofill" });
  } catch (e) {
    console.log("No content script found on this page");
  }
});