# Select Icon Plugin for HFS

Improve your file selection workflow by clicking anywhere on the file icon or name to select it, instead of aiming for small checkboxes.

## 🌟 Capabilities

*   **📱 Touch Friendly**: Makes selecting files on mobile devices significantly easier by expanding the tap target.
*   **🖱️ Click-to-Select**: Click the file icon or file name to toggle selection (when in Select Mode).
*   **⚙️ Configurable Behavior**: Choose whether to click-select on Icons, Names, or both.
*   **🚫 Prevents Misclicks**: Stops files from accidentally opening when you meant to select them during batch operations.

---

## 🚀 Installation

### Option 1: Automatic (Recommended)
1.  Go to your **HFS Admin Panel**.
2.  Navigate to **Plugins** -> **Search online**.
3.  Search for **`select-icon`**.
4.  Click **Install**.

### Option 2: Manual
1.  Download the `dist` folder from this repository.
2.  Place it inside your HFS `plugins` directory.
3.  Rename `dist` folder to `select-icon`.
4.  Restart HFS or reload plugins.

---

## ⚡ Quick Setup Guide

1.  **Activate**: The plugin works out of the box!
2.  **Test**: Enter "Select Mode" in HFS (click the Select/Checkmark icon).
3.  **Click**: Tap any file icon to select it.

---

## ⚙️ Configuration Guide

Settings are organized in **Admin Panel > Plugins > select-icon**.

### 1. Behavior
| Setting | Description | Default |
| :--- | :--- | :--- |
| **Select on Icon Click** | Toggle selection when clicking the file icon. | `On` |
| **Select on Name Click** | Toggle selection when clicking the file text. | `On` |
| **Prevent Navigation** | Block the file from opening when clicking to select. | `On` |

---

## 🛠️ Troubleshooting

### 1. Common Issues
| Error/Event | Description | Solution(s) |
| :--- | :--- | :--- |
| **File Opens Instead of Selecting** | Authentication or State issue. | Ensure you are in **Select Mode** (Checkboxes are visible). |
| **Plugin Not Working** | Script not loaded. | Reload the page. Check browser console for errors. |

---

## 👨‍💻 Technical Details

### Logic
This plugin injects a lightweight Javascript listener that operates in the **Event Capture Phase**. It intercepts click events on the file list *before* HFS processes them. If HFS is in `showFilter` mode (Select Mode), it cancels the default navigation event and toggles the file's selection state in `HFS.state.selected`.

---

## 🏆 Credits

*   **[HFS](https://github.com/rejetto/hfs)**: The HTTP File Server this plugin is built for.
