# chatgpt-to-md

Chrome and Edge extension for exporting ChatGPT conversations to Markdown.

This is a maintained public fork of
[`jsh9/chatgpt-to-markdown`](https://github.com/jsh9/chatgpt-to-markdown) with
updated extraction logic for the current ChatGPT web UI.

## 1. Key Features

- **🧮 Perfect Math Formula Parsing**: Advanced KaTeX support that correctly handles mathematical equations - even fixes ChatGPT's own math formula parsing bugs
- **📋 Complex Markdown Support**:
  - Tables with complex cell content
  - Nested lists (ordered and unordered)
  - Multi-level blockquotes
  - Code blocks with syntax highlighting preservation
  - Inline code formatting
- **Current ChatGPT UI support**: Extracts actual user and assistant message bodies while ignoring toolbar controls
- **Smart Content Detection**: Automatically identifies and properly formats different types of ChatGPT content
- **One-Click Export**: Simple keyboard shortcut (`Alt+Shift+5`) or toolbar button click
- **Robust Processing**: Handles edge cases and maintains formatting integrity across different ChatGPT UI updates

## 2. Installation

Install from source in browser developer mode:

1. Download this extension. You can choose either options:
    * Download the latest stable release from the [Releases](https://github.com/capybaraonchain/chatgpt-to-md/releases) page
    * Clone this repository. [Here](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) is how to clone a GitHub repository.

2. Manually load the downloaded/cloned files into the browser:
    * [Chrome](https://developer.chrome.com/docs/extensions/mv3/getstarted/development-basics/#load-unpacked)
    * [Edge](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/getting-started/extension-sideloading)

## 3. How to use

Navigate to ChatGPT, and to the conversation that you'd like to save as markdown.

Then click on the icon of this extension, or use the following keyboard shortcut:
- Windows and Linux: `Alt + Shift + 5`
- macOS: `Option + Shift + 5`

A markdown file will automatically be saved to your `Downloads` folder.

## 4. Local debugging and testing (for developers)

You can clone this repository and make changes locally.

### 4.1. Building the project

To install and lock the dependencies, run:

```bash
npm install
```

To build the code, run:

```bash
npm run build
```

### 4.2. Testing

To run unit tests, first install dependencies, and then:

```bash
npx jest
```

### 4.3 Auto-format code

Run this command in the terminal:

```bash
npm run auto-format
```

And then check the file diffs.

## 5. License and acknowledgements

This project is released under the MIT License.

- The core code is adapted from code files in https://github.com/ryanschiang/chatgpt-export
  + The original license is included on the top of files that are partially or fully adapted from that repository
- This fork is based on https://github.com/jsh9/chatgpt-to-markdown
- ChatGPT helped draw the icon of this extension
  + The folder [icon_drawing_scripts](./icon_drawing_scripts/) contains the chat transcript, the Python script for drawing the icon, and all draft icons
