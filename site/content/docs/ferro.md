# Ferro

A small language that compiles itself.

You write a program, and get one file that runs without anything else. There is no garbage collector, and the compiler is written in Ferro too.

It needs Apple’s command line tools. If you don’t have them, run `xcode-select --install` first.

## Get it

Run this on your computer:

```sh
mkdir -p ~/.local/bin && curl -fsSL https://github.com/Helms-AI/ferro/releases/download/v0.5.2/ferro-v0.5.2-macos-arm64.tar.gz | tar -xz -C ~/.local/bin ferro ferro-pkg && ~/.local/bin/ferro --version
```

That line is for a Mac with Apple silicon. For other systems, take the file from [the release page](https://github.com/Helms-AI/ferro/releases/latest).

## Try it

```sh
ferro new hello && ferro run hello
```

## Know this first

- It is young. The language still changes between versions.
- There is no download for Windows or for Macs with Intel chips.

## More

| | |
| --- | --- |
| Version | 0.5.2 |
| Runs on | macOS (Apple silicon), Linux |
| Source and questions | [Helms-AI/ferro](https://github.com/Helms-AI/ferro) |
