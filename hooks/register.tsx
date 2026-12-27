import type { Register } from 'claude-code'

const short = (n: number) =>
  n >= 999_500 ? `${+(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1000)}k`

export const register: Register = on => {
  on('session.start', ($, e, next) => {
    // Covers long turns and a limit window that resets while the chat is idle.
    $.clock.every(30_000, () => $.ui.invalidate('ui.render'))

    return next(e)
  })

  on('session.measure', ($, e, next) => {
    $.ui.invalidate('ui.render')

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { context, rateLimits } = await $.session.usage()
    const now = await $.clock.now()
    const limit = (kind: string) => {
      const found = rateLimits.find(l => l.kind === kind)

      if (!found) {
        return { used: '–', resets: '' }
      }

      const at = found.resetsAt ? new Date(found.resetsAt) : undefined

      // The reading is from before the reset, so its percent no longer holds.
      if (at && at.getTime() <= now) {
        return { used: 'just reset', resets: '' }
      }

      const time = at?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

      return { used: `${Math.round(found.percentUsed)}%`, resets: time ? ` (resets ${time})` : '' }
    }

    const exact = context.tokens === undefined ? 0 : (context.tokens / context.window) * 100
    const color = exact >= 90 ? '#ef4444' : exact > 75 ? '#eab308' : undefined
    const used =
      context.tokens === undefined
        ? '–'
        : `${Math.floor(exact)}% (${short(context.tokens)} / ${short(context.window)})`
    const five = limit('five_hour')
    const { Text } = $.ui.resolve(e)

    return (
      <Text color={color} dimColor={!color} tabular wrap="truncate-end">
        {`Context ${used} · 5-hour ${five.used}${five.resets} · Weekly ${limit('seven_day').used}`}
      </Text>
    )
  })
}
