const keyword = new Set(
  'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' ')
)
const builtin = new Set(
  'abs all any bool chr dict enumerate filter float input int len list map max min open ord print range reversed round set sorted str sum tuple type zip'.split(' ')
)

// This lexer only adds color. Skulpt receives the unmodified source.
const token = /(?<string>(?:[rbfu]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(?<comment>#[^\n]*)|(?<number>\d+(?:\.\d+)?)|[_\p{ID_Start}][_\p{ID_Continue}]*|[ \t]+|[\s\S]/giu

function color(match) {
  if (match.groups.string) return 'string'
  if (match.groups.comment) return 'comment'
  if (match.groups.number) return 'number'
  if (keyword.has(match[0])) return 'keyword'
  if (builtin.has(match[0])) return 'builtin'
  return ''
}

export function highlight(source) {
  const lines = [[]]
  for (const match of source.matchAll(token)) {
    const kind = color(match)
    match[0].split('\n').forEach((text, i) => {
      if (i) lines.push([])
      if (text) lines.at(-1).push({ text, kind })
    })
  }
  return lines
}
