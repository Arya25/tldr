chrome.runtime.onMessage.addListener((message) => {
  if (message.summary) {
    let summaryBox = document.createElement("div");
    summaryBox.innerText = "Summary: " + message.summary;
    summaryBox.style.position = "fixed";
    summaryBox.style.bottom = "10px";
    summaryBox.style.right = "10px";
    summaryBox.style.background = "white";
    summaryBox.style.padding = "10px";
    summaryBox.style.border = "1px solid black";
    summaryBox.style.zIndex = "10000";
    document.body.appendChild(summaryBox);
  }
});
