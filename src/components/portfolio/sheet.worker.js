import { read, utils } from 'xlsx'

// Parse off the UI thread. Only transfer the visible page, never execute formulas or macros.
const pageSize = 150
const columnLimit = 64
let book
let tabs
function page(sheetIndex, offset) {
  const sheet = book.Sheets[tabs[sheetIndex]]
  const range = utils.decode_range(sheet['!ref'] || 'A1')
  const count = Math.max(1, range.e.r + 1)
  const end = Math.min(offset + pageSize, Math.max(12,count))
  const visible = (i, info) => !info?.[i]?.hidden
  const cols = []
  for (let c=0;c<Math.min(columnLimit, Math.max(1,range.e.c+1));c++) {
    if (!visible(c,sheet['!cols'])) continue
    const spec = sheet['!cols']?.[c]
    cols.push({ c, label: utils.encode_col(c), width: Math.max(64, Math.min(820, spec?.wpx || 155)) })
  }
  const rows = []
  const spans = new Map()
  for (const m of (sheet['!merges'] || [])) {
    if (m.e.r<offset || m.s.r>=end || m.s.c>=columnLimit) continue
    const columns = cols.filter(({c}) => c>=m.s.c && c<=m.e.c)
    const lines = []
    for(let r=Math.max(m.s.r,offset); r<=Math.min(m.e.r,end-1);r++) if(visible(r,sheet['!rows'])) lines.push(r)
    for(const r of lines) for(const {c} of columns) {
      spans.set(r+':'+c, r===lines[0] && c===columns[0] ? {
        colSpan:columns.length,rowSpan:lines.length,source:utils.encode_cell(m.s)
      } : null)
    }
  }
  for (let r=offset;r<end;r++) {
    if (!visible(r,sheet['!rows'])) continue
    const cells=[]
    for (const {c,label} of cols) {
      const span = spans.get(r+':'+c)
      if (span===null) continue
      const address = label+(r+1)
      const cell = sheet[span?.source || address]
      const display = cell ? cell.w ?? utils.format_cell(cell) : ''
      const rgb = cell?.s?.fgColor?.rgb
      const fill = /^[0-9a-f]{6}$/i.test(rgb) ? '#'+rgb : undefined
      cells.push({ address, c, value:display, formula:cell?.f ? '='+cell.f : '', number:cell?.t==='n',
        fill, colSpan:span?.colSpan, rowSpan:span?.rowSpan })
    }
    // Excel lets headings flow over blank neighbors. Span matching empty cells for display.
    const first = cells[0]
    if (first?.value && !first.number && !first.colSpan && !first.rowSpan &&
        cells.length === cols.length && cells.length>1 && cells.slice(1).every(cell=>
          !cell.value && !cell.formula && !cell.colSpan && !cell.rowSpan && cell.fill===first.fill)) {
      first.colSpan = cells.length
      first.heading = true
      cells.splice(1)
    }
    rows.push({r,cells,height: Math.min(120,Math.max(30,sheet['!rows']?.[r]?.hpx || 0))})
  }
  return { tabs, sheetIndex, offset, count, rows, cols, pageSize, limited:range.e.c >= columnLimit }
}
self.onmessage = ({data}) => {
  try {
    if (data.bytes) {
      book = read(data.bytes,{type:'array',cellStyles:true,cellHTML:false,cellFormula:true,cellText:true,bookVBA:false})
      tabs = book.SheetNames.filter((_,i) => !book.Workbook?.Sheets?.[i]?.Hidden)
      if(!tabs.length) throw new Error()
    }
    self.postMessage(page(data.sheetIndex,data.offset))
  } catch { self.postMessage({error:true}) }
}
