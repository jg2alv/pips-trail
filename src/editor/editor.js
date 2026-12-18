import { highlight } from './highlighting.js'
import { editRegion } from './permissions.js'

function element(tag, className, text = '') {
  const node = document.createElement(tag)
  node.className = className
  node.textContent = text
  return node
}

function label(node, pt, en) {
  node.setAttribute('aria-label', document.documentElement.lang.startsWith('en') ? en : pt)
}

function indent(event) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.isComposing) return
  const field = event.currentTarget
  if (field.readOnly) return
  if (event.key === 'Escape') {
    field.blur()
    return
  }
  if (event.key !== 'Enter' && event.key !== 'Tab') return
  const line = field.value.slice(0, field.selectionStart).split('\n').at(-1)
  const spaces = line.match(/^[ \t]*/)[0] + (line.trimEnd().endsWith(':') ? '    ' : '')
  if (event.key === 'Enter' && !spaces) return
  event.preventDefault()
  field.setRangeText(event.key === 'Tab' ? '    ' : '\n' + spaces,
    field.selectionStart, field.selectionEnd, 'end')
  field.dispatchEvent(new Event('input', { bubbles: true }))
}

export class Editor {
  constructor(root, onChange = () => {}) {
    this.root = root
    this.onChange = onChange
    root.classList.add('python-editor')
    root.dir = 'ltr'
  }

  load({ mode, code, editableLine, placeholders = [] }) {
    this.placeholders = placeholders
    this.original = code
    this.mode = mode
    this.region = editRegion(mode, code, editableLine)
    this.field = null
    this.root.classList.toggle('py-blocks', ['run', 'investigate', 'predict'].includes(mode))
    this.root.classList.toggle('py-modify', mode === 'modify')
    this.root.classList.remove('py-locked')
    this.root.tabIndex = this.region ? -1 : 0
    this.root.setAttribute('role', 'group')
    label(this.root, 'Código Python', 'Python code')

    this.gutter = element('div', 'py-gutter')
    this.gutter.setAttribute('aria-hidden', 'true')
    this.source = element('div', 'py-source')
    this.lines = element('div', 'py-lines')
    this.source.append(this.lines)
    const track = element('div', 'py-track')
    track.append(this.gutter, this.source)
    this.root.replaceChildren(track)

    if (this.region) this.createField()
    this.render()
    this.trace(null, new Set())
    this.root.scrollTo(0, 0)
  }

  createField() {
    const message = this.region.type === 'message'
    const field = this.field = message
      ? element('input', 'py-message')
      : element('textarea', 'py-area')
    field.value = this.region.value
    field.autocapitalize = 'off'
    field.autocomplete = 'off'
    field.setAttribute('autocorrect', 'off')
    field.spellcheck = false
    if (message) {
      const line = this.region.line + 1
      label(field, 'Texto da linha ' + line, 'Text on line ' + line)
      this.sizeMessage()
    } else {
      const start = this.region.first + 1
      label(field, this.region.first ? 'Código editável a partir da linha ' + start : 'Escreva em Python',
        this.region.first ? 'Editable code from line ' + start : 'Write Python code')
      field.wrap = 'off'
      if (this.placeholders.length) {
        field.setAttribute('aria-placeholder', this.placeholders.join('\n'))
        field.addEventListener('click', event => this.selectPlaceholder(event))
      }
      field.style.setProperty('--py-first', this.region.first)
      field.addEventListener('keydown', indent)
      field.addEventListener('keyup', () => this.revealCaret())
      this.source.append(field)
    }
    field.addEventListener('input', () => {
      if (message) this.sizeMessage()
      else {
        this.render()
        this.revealCaret()
      }
      this.error(null)
      this.onChange(this.code)
    })
  }

  // Um clique na segunda sugestão pode ocorrer antes de existir uma segunda linha.
  // Abra apenas as linhas em branco necessárias para posicionar o cursor.
  selectPlaceholder(event) {
    const field = this.field
    if (field.readOnly || field.selectionStart !== field.selectionEnd) return
    const line = Math.floor((event.clientY - field.getBoundingClientRect().top) /
      parseFloat(getComputedStyle(field).lineHeight))
    const last = field.value.split('\n').length - 1
    if (line <= last || !this.placeholders[line]) return
    field.setRangeText('\n'.repeat(line - last), field.value.length, field.value.length, 'end')
    field.dispatchEvent(new Event('input', { bubbles: true }))
  }

  sizeMessage() {
    this.field.style.width = Math.max(4, Array.from(this.field.value).length + 1) + 'ch'
  }

  get code() {
    return this.region ? this.region.source(this.field.value) : this.original
  }

  // A textarea above the syntax layer holds only the editable lines.
  // Fixed lines cannot be overwritten by selection, deletion or paste.
  render() {
    const numbers = document.createDocumentFragment()
    const rows = document.createDocumentFragment()
    this.active = this.problem = null
    const lines = highlight(this.code)
    while (lines.length < this.placeholders.length) lines.push([])
    lines.forEach((tokens, index) => {
      const number = element('div', 'py-no', String(index + 1))
      numbers.append(number)
      const row = element('div', 'py-line')
      if (this.mode === 'modify' && index < this.region.first) {
        number.classList.add('py-fixed')
        row.classList.add('py-fixed')
      }
      const text = element('span', 'py-text')
      if (this.region?.type === 'code' && index >= this.region.first) {
        row.classList.add('py-editable')
        row.setAttribute('aria-hidden', 'true')
      }
      for (const token of tokens) {
        if (this.region?.type === 'message' && index === this.region.line && token.kind === 'string') {
          const span = element('span', 'py-string', '"')
          this.preview = element('span', 'py-preview')
          this.preview.hidden = true
          span.append(this.field, this.preview, '"')
          text.append(span)
        } else {
          text.append(token.kind ? element('span', 'py-' + token.kind, token.text) : token.text)
        }
      }
      row.append(text)
      if (!tokens.length && this.placeholders[index]) {
        row.append(element('span', 'py-placeholder', this.placeholders[index]))
      }
      rows.append(row)
    })
    this.gutter.replaceChildren(numbers)
    this.lines.replaceChildren(rows)
    if (this.region?.type === 'code') {
      // The outer container provides both scrollbars for the text and its mirror.
      this.field.scrollTop = this.field.scrollLeft = 0
    }
  }

  mark(line, name, state) {
    if (!line) return
    this.lines.children[line - 1]?.classList.toggle(name, state)
    this.gutter.children[line - 1]?.classList.toggle(name, state)
  }

  reveal(line) {
    const row = this.lines.children[line - 1]
    if (!row) return
    const top = row.getBoundingClientRect().top - this.root.getBoundingClientRect().top - this.root.clientTop
    const bottom = top + row.offsetHeight
    if (top < 0) this.root.scrollTop += top
    else if (bottom > this.root.clientHeight) this.root.scrollTop += bottom - this.root.clientHeight
  }

  // The sticky number column covers part of the textarea when scrolled sideways.
  // Follow the caret in the highlighted copy, including after multiline pastes.
  revealCaret() {
    const field = this.field
    if (field.readOnly || field.selectionStart !== field.selectionEnd) return
    const lines = field.value.slice(0, field.selectionStart).split('\n')
    const line = lines.length + this.region.first
    this.reveal(line)
    if (this.root.scrollWidth <= this.root.clientWidth) return
    const text = this.lines.children[line - 1].firstElementChild
    let column = lines.at(-1).length
    let x = text.getBoundingClientRect().left
    for (const node of text.childNodes) {
      if (column <= node.textContent.length) {
        const caret = document.createRange()
        caret.setStart(node.firstChild ?? node, column)
        caret.collapse(true)
        x = caret.getBoundingClientRect().left
        break
      }
      column -= node.textContent.length
    }
    const left = this.gutter.getBoundingClientRect().right + field.offsetLeft
    const right = this.root.getBoundingClientRect().left + this.root.clientWidth - 5
    if (x < left) this.root.scrollLeft += x - left
    else if (x > right) this.root.scrollLeft += x - right
  }

  trace(activeLine, executed = new Set()) {
    this.mark(this.active, 'py-current', false)
    this.active = activeLine
    this.mark(activeLine, 'py-current', true)
    if (activeLine) this.mark(activeLine, 'py-past', true)
    if (!this.region) {
      // Keep the first instruction legible when the player first sees the program.
      const ready = !activeLine && !executed.size
      for (let i = 1; i <= this.lines.childElementCount; i++) {
        this.mark(i, 'py-future', !(ready && i === 1) && activeLine !== i && !executed.has(i))
      }
    }
    if (activeLine) this.reveal(activeLine)
  }

  error(line) {
    this.mark(this.problem, 'py-error', false)
    this.problem = line
    this.mark(line, 'py-error', true)
    this.field?.setAttribute('aria-invalid', String(Boolean(line)))
    if (line) this.reveal(line)
  }

  lock(locked) {
    this.root.classList.toggle('py-locked', locked)
    if (locked) this.root.scrollLeft = 0
    else this.root.querySelectorAll('.py-past').forEach(row => row.classList.remove('py-past'))
    if (this.field) this.field.readOnly = locked
    if (this.region?.type === 'message') {
      this.preview.textContent = JSON.stringify(this.field.value).slice(1, -1)
      this.preview.hidden = !locked
      this.field.hidden = locked
    }
  }

  focus() {
    const target = this.field ?? this.root
    target.focus()
    if (this.region?.type === 'message') this.field.select()
  }
}
