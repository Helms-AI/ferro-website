# Start

Two lines get most people going. Which one depends on what you have.

## You use a coding agent

Add the marketplace, and give your agent a memory:

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-memories@ferro
```

Start a new session, and say: “Remember that we use tabs in this project.” [More plugins](help-your-agent)

## You want to write a program

Get the language, on a Mac with Apple silicon:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

Then [write a program](write-a-program).

## You want neither

[Two apps](use-an-app) work without an agent: FerroCapture takes pictures of your screen, and FerroDisk shows what fills your disk.

Not sure? [Choose by what you want to do](choose).
