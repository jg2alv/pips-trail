// Each exercise owns its fixed source. Only the selected fragment reaches the input.
export function editRegion(mode, source, editableLine = 1) {
  if (mode === 'investigate') {
    const line = editableLine - 1
    const lines = source.split('\n')
    // Apenas o literal de uma atribuição ou de um print pode mudar.
    const match = /^(print\(|[a-zA-Z_]\w*\s*=\s*)("(?:\\.|[^"\\])*")(\)?)$/u.exec(lines[line])
    if (!match || match[1].startsWith('print(') !== Boolean(match[3])) {
      throw new Error('Expected a quoted value in an assignment or print()')
    }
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
    const first = mode === 'modify' ? editableLine - 1 : 0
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
