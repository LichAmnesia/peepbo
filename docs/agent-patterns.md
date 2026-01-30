---
summary: 'Patterns for robust automation using Peepbo'
read_when:
  - 'planning automation sequences'
  - 'troubleshooting flaky interactions'
---

# Agent Patterns

When building automation using Peepbo, follow these patterns to ensure reliability and recoverability.

## 1. Verify Environment First

Before attempting complex automation, verify that the environment supports the necessary operations.

**Pattern:**
1. Run `peepbo verify` to check for `xdotool` and screenshot capabilities.
2. If verification fails, stop and request user intervention (e.g., "Please run `sudo apt-get install xdotool`").

## 2. Check-Act-Verify Loop

Blind automation often fails due to race conditions or unexpected popups. Always use a feedback loop.

**Pattern:**
1. **Check:** Use `peepbo window active` to confirm the correct application is focused.
2. **Act:** Perform the action (e.g., `peepbo type`, `peepbo click`).
3. **Verify:** Use `peepbo image` to capture the state after the action, or `peepbo window active` to confirm a window switch occurred.

**Example:**
```bash
# Goal: Open Chrome
# 1. Focus Chrome
peepbo window focus "Chrome"
# 2. Confirm Focus
peepbo window active 
# (If output contains "Chrome", proceed)
# 3. Open New Tab
peepbo key "ctrl+t"
```

## 3. Visual Verification

Since Peepbo runs on Linux, it may interact with various Window Managers (GNOME, KDE, i3). Layouts vary.

**Pattern:**
- Prefer `peepbo image` to "see" the screen before clicking absolute coordinates.
- If possible, ask the user for coordinate hints or use visual analysis (if available to the agent) to determine click targets.

## 4. Safe Typing

Typing can be dangerous if focus is lost (e.g., typing a command into a chat window instead of a terminal).

**Pattern:**
- Always ensure the target window is focused immediately before a `peepbo type` command.
- Use `peepbo key "ctrl+a" "BackSpace"` (or similar) to clear fields before typing if replacing text.

## 5. Handling Delays

UI animations take time.

**Pattern:**
- Peepbo commands return when the OS *sends* the event, not when the UI *updates*.
- Agents should assume a small latency (200-500ms) is needed after operations like opening menus or switching windows.
- Use `peepbo image` after a delay to confirm the UI has settled.
