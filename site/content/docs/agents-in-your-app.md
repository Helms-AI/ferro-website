# Agents in your app

Let your app work with the coding agent that somebody already has.

1. **Find it.** [Ferro Harness Detection](ferro-harness-detection) says which agents are there, and which can take a prompt.
2. **Ask it.** [Ferro ACP](ferro-acp) sends the prompt, and gives you the answer and a receipt.
3. **Sign in.** [Ferro Web](ferro-web) connects a person’s accounts, if your app needs them.

Your app doesn’t need a key for a model. The agent uses the person’s own account, and their own limits.

## Try the first two

```sh
ferro-harness-detect
```

```sh
ferro-acp prompt --mode cli-json --harness codex --text "Say hello" --json
```

The second one sends a prompt with your account, so it can cost something.
