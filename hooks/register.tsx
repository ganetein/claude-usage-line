import type { Register } from 'claude-code'

const short = (n: number) =>
  n >= 999_500 ? `${+(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1000)}k`

const colorFor = (percent: number) =>
  percent >= 90 ? '#ef4444' : percent > 75 ? '#eab308' : undefined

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
        return { used: '–', resets: '', color: undefined }
      }

      const at = found.resetsAt ? new Date(found.resetsAt) : undefined

      // The reading is from before the reset, so its percent no longer holds.
      if (at && at.getTime() <= now) {
        return { used: 'just reset', resets: '', color: undefined }
      }

      const time = at?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      const percent = Math.round(found.percentUsed)

      return { used: `${percent}%`, resets: time ? ` (resets ${time})` : '', color: colorFor(percent) }
    }

    const exact = context.tokens === undefined ? 0 : (context.tokens / context.window) * 100
    const used =
      context.tokens === undefined
        ? '–'
        : `${Math.floor(exact)}% (${short(context.tokens)} / ${short(context.window)})`
    const five = limit('five_hour')
    const week = limit('seven_day')
    const { Text } = $.ui.resolve(e)
    const part = (text: string, color?: string) => (
      <Text color={color} dimColor={!color}>
        {text}
      </Text>
    )

    return (
      <Text tabular wrap="truncate-end">
        {part(`Context ${used}`, colorFor(exact))}
        {part(' · ')}
        {part(`5-hour ${five.used}${five.resets}`, five.color)}
        {part(' · ')}
        {part(`Weekly ${week.used}`, week.color)}
      </Text>
    )
  })
}
