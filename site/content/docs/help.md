# Help

What to do when something doesn’t work.

## The command isn’t found

Your terminal doesn’t look in `~/.local/bin`. Add it:

```sh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && exec zsh
```

## My agent doesn’t see the plugin

Start a new session. Then check that it is installed:

```sh
claude plugin list
```

## It asks for Screen Recording or Accessibility

[FerroDesktop](ferro-desktop) and [FerroCapture](ferro-capture) need them to see and use your apps. Allow them in **System Settings**, under **Privacy & Security**, and open the app again.

## “Bad CPU type in executable”

The program is for another chip. [Which computer](which-computer)

## Ask

Open an issue in the repository of the part. Say which version, and what you ran. Look for private names in your text before you send it.
