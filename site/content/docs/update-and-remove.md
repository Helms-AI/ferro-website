# Update and remove

Get the newest version, or take a part off your computer.

## Plugins

```sh
claude plugin marketplace update ferro && claude plugin update ferro-memories@ferro
```

```sh
claude plugin uninstall ferro-memories@ferro
```

## The language and the small programs

They are single files in `~/.local/bin`. Run the line that installed them again to update. Delete the file to remove it:

```sh
rm ~/.local/bin/ferro ~/.local/bin/ferro-pkg
```

## Packages in a project

To update, add the package again with the newer tag.

## Apps

Move the app to the Trash. Your memories stay in `~/.ferro-memories` until you delete that folder.
