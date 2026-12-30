# usage-line

A Claude Code mod that shows one line above the message box:

`Context 15% (151k / 1M) · 5-hour 10% (resets 4:00 AM) · Weekly 7%`

- Each part turns yellow above 75% and red from 90%, on its own, so you can see which one is close.
- It updates after each reply and every 30 seconds.
- A new chat shows dashes until its first reply. The limits need a Claude subscription, and come from that chat's own last reply.

Made and tested with Claude Code 2.1.355 in the desktop app on Windows.

## What it looks like

Normal:

![Grey line at 20% context](images/normal.png)

Yellow, above 75%:

![Yellow line at 80% context](images/yellow.png)

Red, from 90%:

![Red line at 90% context](images/red.png)

The red picture is a real screenshot. The other two are simulated from it. All three are from version 0.1.0, where context coloured the whole line. Now only the part that is close to its limit changes colour.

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
