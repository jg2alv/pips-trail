// Each exercise owns its fixed source. Only the selected fragment reaches the input.
export function editRegion(mode, source) {
  if (mode === 'investigate' || mode === 'inspect') {
    const line = mode === 'inspect' ? 2 : 0
    const lines = source.split('\n')
    const match = /^(print\()("(?:\\.|[^"\\])*")(\))$/u.exec(lines[line])
    if (!match) throw new Error('Expected print("…")')
    return {
      type: 'message', line,
      value: JSON.parse(match[2]),
      // The field holds text, never an expression supplied by the player.
      source: text => lines.map((current, i) =>
        i === line ? match[1] + JSON.stringify(text) + match[3] : current
      ).join('\n')
    }
  }

  if (mode === 'modify' || mode === 'make') {
    const first = mode === 'modify' ? 2 : 0
    const lines = source.split('\n')
    const prefix = lines.slice(0, first)
    return {
      type: 'code',
      first,
      value: lines.slice(first).join('\n'),
      source: text => [...prefix, text].join('\n')
    }
  }
  return null
}
