chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "summarizeText",
    title: "TL;DR",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "summarizeText") {
    const selectedText = info.selectionText;
    if (selectedText) {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: showLoader,
      });

      const summary = await summarizeText(selectedText);

      // Send the summary to the content script to display
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: displaySummary,
        args: [summary],
      });
    }
  }
});

// Function to send text to Hugging Face API and get the summary
async function summarizeText(text) {
  const API_KEY = process.env.HF_TOKEN;
  const API_URL =
    "https://api-inference.huggingface.co/models/facebook/bart-large-cnn";
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: text }),
    });

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
      const data = await response.json();
      return data[0]?.summary_text || "Failed to summarize text.";
    } else {
      console.log("sorry, no json");
      return "Sorry, our AI service is down and we are not able to summarize this text for you.";
    }
  } catch (error) {
    console.log("sorry", error);
    return "Sorry, our AI service is down and we are not able to summarize this text for you.";
  }
}

// async function summarizeText(text) {
//   const delay = new Promise((resolve) => {
//     setTimeout(resolve, 3000);
//     return "sample text";
//   });
// }

// Function to display the summary as an alert (executed in the content script)
// function displaySummary(summary) {
//   alert("Summary:\n" + summary);
// }

function showLoader() {
  const loader = document.createElement("div");
  loader.id = "loader";
  loader.innerHTML = "";
  const gif = document.createElement("img");
  gif.src =
    "https://firebasestorage.googleapis.com/v0/b/portfolio-69925.firebasestorage.app/o/tldr-loader.gif?alt=media&token=f9443cfa-9f13-4c93-b111-93984c174e49";
  gif.alt = "Loading...";
  loader.appendChild(gif);
  document.body.appendChild(loader);
}

// Function to display the summary as a custom HTML component (executed in the content script)
async function displaySummary(summary) {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.remove();
  }
  const summaryContainer = document.createElement("div");
  summaryContainer.id = "summaryContainer";
  summaryContainer.innerHTML = `
      <h3>Summary</h3>
      <p>${summary}</p>
      <button id="closeSummary">Close</button>
    `;

  document.body.appendChild(summaryContainer);

  document.getElementById("closeSummary").addEventListener("click", () => {
    summaryContainer.remove();
  });
}
