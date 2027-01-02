# Help your agent

Each plugin gives your coding agent something it couldn’t do before.

## Claude Code

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-memories@ferro && claude plugin install ferro-desktop@ferro
```

## Other agents

For Codex:

```sh
codex plugin marketplace add Helms-AI/ferro-marketplace && codex plugin add ferro-memories@ferro
```

For Antigravity:

```sh
git clone --depth 1 https://github.com/Helms-AI/ferro-marketplace.git && agy plugin install ./ferro-marketplace/plugins/ferro-memories
```

Put another name in place of `ferro-memories` to get another plugin.

## Then ask

Start a new session, and ask for something:

| Plugin | You say |
| --- | --- |
| `ferro-memories` | Remember that the staging database is read-only. |
| `ferro-desktop` | Open Calculator, and work out 7 times 6. |
| `ferro-capture` | Take a picture of this window, and read the error in it. |
| `ferro-disk` | What takes the most space in my home folder? Don’t delete anything. |
| `ferro-designer` | Check the contrast of our design system. |

## How many?

Two or three. Each plugin gives your agent more to read.
