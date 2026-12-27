# usage-line

A Claude Code mod that shows one line above the message box:

`Context 15% (151k / 1M) · 5-hour 10% (resets 4:00 AM) · Weekly 7%`

- The line turns yellow when context passes 75% and red at 90%.

  ![The line in red at 90% context](images/red-at-90.png)

- It updates after each reply and every 30 seconds.
- A new chat shows dashes until its first reply. The limits need a Claude subscription, and come from that chat's own last reply.

Made and tested with Claude Code 2.1.355 in the desktop app on Windows.

## Install

At the prompt of a terminal session:

```
/plugin install usage-line --marketplace ganetein/claude-usage-line
```

Answer `y` to add the marketplace, then choose the user scope to have it in every chat.

From a shell:

```
claude plugin install usage-line --marketplace ganetein/claude-usage-line
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `ganetein/claude-usage-line`, then Add plugin.
