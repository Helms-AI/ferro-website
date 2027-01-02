# Ferro Workflows

One file, and every repository gets the same checks.

Your repository has one small workflow file. The checks, the tests and the release come from a shared place. Run the line in your repository, then change the version file to yours.

## Get it

Run this in your repository:

```sh
curl -fsSL --create-dirs -o .github/workflows/ferro.yml https://raw.githubusercontent.com/Helms-AI/ferro-js/main/.github/workflows/ferro.yml
```



## Know this first

- It installs Ferro on macOS runners only.
- It sends plugins to Ferro’s own marketplace only.

## More

| | |
| --- | --- |
| Version | 1.5.1 |
| Runs on | GitHub Actions |
| Source and questions | [Helms-AI/ferro-workflows](https://github.com/Helms-AI/ferro-workflows) |
