// GLSL and WGSL as HTML with each token's kind as a class: comments, numbers, keywords, types and called functions.
const KEYWORDS = new Set('if else for while loop break continue return const let var fn struct switch case default discard in out inout uniform select true false'.split(' '))
const TYPE = /^(void|bool|int|uint|float|[iu]?vec[234][fiu]?|mat[234](x[234])?f?|f32|i32|u32|array|vec[234]|sampler2D|texture_\w+)$/
const TOKEN = /(\/\/[^\n]*)|(#\w+)|(\b\d+\.?\d*(?:e[+-]?\d+)?[fu]?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g

const escape = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
const span = (kind, text) => `<span class="hl-${kind}">${escape(text)}</span>`

/** the code as HTML, its tokens in spans of class hl-comment, hl-directive, hl-number, hl-keyword, hl-type, hl-call */
export function highlight(code) {
  let html = ''
  let at = 0
  for (const m of code.matchAll(TOKEN)) {
    html += escape(code.slice(at, m.index))
    const [text, comment, directive, number, called, word] = m
    const name = called ?? word
    if (comment) html += span('comment', text)
    else if (directive) html += span('directive', text)
    else if (number) html += span('number', text)
    else if (TYPE.test(name)) html += span('type', text)
    else if (KEYWORDS.has(name)) html += span('keyword', text)
    else html += called ? span('call', text) : escape(text)
    at = m.index + text.length
  }
  return html + escape(code.slice(at))
}
