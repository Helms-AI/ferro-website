# Write a program

From nothing to a program that runs. You need [the language](ferro) first.

## Make one

```sh
ferro new hello && ferro run hello
```

## Check it and test it

```sh
ferro check hello && ferro test hello
```

`check` only reads the code, so it is fast. `test` runs your tests.

## Add a part

Run this inside a project:

```sh
ferro pkg add github:Helms-AI/ferro-charts --path src/charts --tag v0.5.1
```

Now your program can draw [charts](ferro-charts). [Ferro Theme](ferro-theme) is added the same way.

## Then

- [Ferro Plugger](ferro-plugger) builds it as a window or a web page.
- [Ferro TUI](ferro-tui) checks it and fixes it, with your agent beside it.
- [Ferro Workflows](ferro-workflows) tests it on GitHub.
