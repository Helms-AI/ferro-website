# Which computer

Most of it is made for Macs with Apple silicon. Some of it runs elsewhere.

| | Mac, Apple silicon | Linux | Windows |
| --- | --- | --- | --- |
| [Ferro](ferro) | Yes | Yes | No |
| [Ferro TUI](ferro-tui) | Yes | Yes | No |
| [FerroDesktop](ferro-desktop) | Yes | Yes | Yes |
| [FerroCapture](ferro-capture) | Yes | Yes, Intel and AMD | Yes |
| [FerroDisk](ferro-disk) | Yes | No | No |
| [FerroMemories](ferro-memories) | Yes | No | No |
| [Ferro Designer](ferro-designer) | Yes | No | No |
| [Ferro ACP](ferro-acp) | Yes | No | No |
| [Ferro Harness Detection](ferro-harness-detection) | Yes | No | No |
| [Ferro Web](ferro-web) | Yes | No | No |

The packages for Ferro programs work wherever Ferro does: [Ferro UI](ferro-ui), [Ferro Theme](ferro-theme), [Ferro Charts](ferro-charts) and [Ferro JS](ferro-js). With [Ferro Plugger](ferro-plugger), each shell has its own system.

## Macs with Intel chips

There are no ready-made programs for them.

## Which chip do I have?

```sh
uname -m
```

`arm64` is Apple silicon. `x86_64` is Intel.
