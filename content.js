chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "autofill") {

    document.querySelectorAll("input").forEach(input => {
      input.value = "Test Value";
    });

    document.querySelectorAll("textarea").forEach(area => {
      area.value = "This is auto filled text";
    });

  }
});