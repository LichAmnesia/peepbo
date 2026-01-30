---
summary: 'Reference for Peepbo CLI tools'
read_when:
  - 'building automation scripts using Peepbo'
  - 'debugging command arguments and options'
---

# Tool Reference

This document describes the CLI tools available in Peepbo, designed for Linux automation.

## `peepbo image`

Captures a screenshot of the current screen. Supports `gnome-screenshot`, `scrot`, and `ImageMagick`.

### Options
| Flag | Description | Default |
| --- | --- | --- |
| `-o, --output <path>` | The file path where the screenshot will be saved. | `screenshot.png` (in CWD) |
| `-t, --tool <name>` | Force specific tool (`gnome-screenshot`, `scrot`, `imagemagick`). | Auto-detected |

### Examples
```bash
# Capture screen to default screenshot.png
peepbo image

# Capture to a specific path
peepbo image --output /tmp/debug-state.png

# Force use of gnome-screenshot
peepbo image --tool gnome-screenshot
```

---

## `peepbo click`

Performs mouse click operations. Can move the mouse before clicking.

### Options
| Flag | Description | Default |
| --- | --- | --- |
| `-x, --x <number>` | X coordinate to move to before clicking. | Current Mouse X |
| `-y, --y <number>` | Y coordinate to move to before clicking. | Current Mouse Y |
| `-b, --button <number>` | Mouse button (1=left, 2=middle, 3=right). | `1` |
| `-d, --double` | Perform a double-click. | `false` |

### Examples
```bash
# Click left button at current position
peepbo click

# Move to 100, 200 and double-click
peepbo click --x 100 --y 200 --double

# Right click at current position
peepbo click --button 3
```

---

## `peepbo type`

Types text using the keyboard. Useful for entering data into forms or terminals.

### Arguments
| Argument | Description |
| --- | --- |
| `<text>` | The string of text to type. |

### Options
| Flag | Description | Default |
| --- | --- | --- |
| `--delay <ms>` | Delay between keystrokes in milliseconds. | `12` |

### Examples
```bash
# Type "Hello World"
peepbo type "Hello World"

# Type slowly
peepbo type "Slow typing" --delay 100
```

---

## `peepbo key`

Simulates key presses, including combinations and special keys.

### Arguments
| Argument | Description |
| --- | --- |
| `<keys>` | The key sequence to press (e.g., `ctrl+c`, `Return`, `alt+Tab`). |

### Options
| Flag | Description | Default |
| --- | --- | --- |
| `--delay <ms>` | Delay between keys in milliseconds. | `12` |

### Examples
```bash
# Press Enter
peepbo key "Return"

# Copy (Ctrl+C)
peepbo key "ctrl+c"

# Close window (Alt+F4)
peepbo key "alt+F4"
```

---

## `peepbo window`

Manages and queries window state.

### Subcommands

#### `active`
Prints the title of the currently active (focused) window.

#### `focus <name>`
Searches for a visible window matching the regex pattern `<name>` and activates (focuses) it.

### Examples
```bash
# Get active window title
peepbo window active

# Focus Google Chrome
peepbo window focus "Chrome"

# Focus VS Code
peepbo window focus "Code"
```

---

## `peepbo verify`

Checks for necessary system dependencies (`scrot`, `xdotool`, etc.) and provides installation instructions if missing.

### Examples
```bash
peepbo verify
```
