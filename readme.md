# TL;DR Chrome Extension

TL;DR is a Chrome extension that allows users to summarize selected text on a webpage using AI.

## Features

- Summarize selected text on any webpage.
- Display the summary in a custom HTML component.
- Show a loader while the summary is being generated.

## Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/yourusername/tldr.git
   ```

## Usage

1. Select the text you want to summarize on any webpage.

2. Right-click and choose the "TL;DR" option from the context menu.

3. A loader will appear while the summary is being generated.

4. The summary will be displayed in a custom HTML component on the webpage.

## Files

1. background.js: Contains the background script that handles context menu interactions and communicates with the Hugging Face API.
2. contentScript.js: Contains the script that displays the summary on the webpage.
3. styles.css: Contains the CSS styles for the summary container and loader.
4. manifest.json: Contains the extension's manifest file.

## Dependencies

1. Hugging Face API: Used for text summarization.
