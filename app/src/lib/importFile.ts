import { MAX_BYTES, parseCsv, type Cell, type Table } from './importer';

export class ImportFileError extends Error {
  constructor(public code: 'size' | 'format' | 'empty') { super(code); }
}

const toText = (v: unknown): Cell => {
  if (v == null) return '';
  if (typeof v === 'number' || typeof v === 'string') return v;
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (v instanceof Date) {
    const p = (n: number) => String(n).padStart(2, '0');
    const time = v.getUTCHours() || v.getUTCMinutes() ? ` ${p(v.getUTCHours())}:${p(v.getUTCMinutes())}` : '';
    return `${v.getUTCFullYear()}-${p(v.getUTCMonth() + 1)}-${p(v.getUTCDate())}${time}`;
  }
  const o = v as { result?: unknown; richText?: { text: string }[]; text?: string };
  if ('result' in o) return toText(o.result);
  if (o.richText) return o.richText.map((x) => x.text).join('');
  if (typeof o.text === 'string') return o.text;
  return '';
};

/** Read a .csv/.txt or .xlsx file into a table. The spreadsheet library loads only when an .xlsx is chosen. */
export async function readTable(file: File): Promise<Table> {
  if (file.size > MAX_BYTES) throw new ImportFileError('size');
  const name = file.name.toLowerCase();
  let table: Table;
  if (name.endsWith('.xlsx')) {
    const bytes = await file.arrayBuffer();
    if (new Uint8Array(bytes, 0, 2).join() !== '80,75') throw new ImportFileError('format'); // not a zip
    const { default: ExcelJS } = await import('exceljs');
    const wb = new ExcelJS.Workbook();
    try { await wb.xlsx.load(bytes); } catch { throw new ImportFileError('format'); }
    const ws = wb.worksheets.find((s) => s.rowCount > 0);
    if (!ws) throw new ImportFileError('empty');
    table = [];
    ws.eachRow({ includeEmpty: false }, (row) => {
      const cells: Cell[] = [];
      row.eachCell({ includeEmpty: true }, (c, n) => { cells[n - 1] = toText(c.value); });
      table.push(Array.from(cells, (c) => c ?? ''));
    });
  } else if (/\.(csv|txt|tsv)$/.test(name) || file.type.startsWith('text/')) {
    table = parseCsv(await file.text());
  } else throw new ImportFileError('format');
  if (!table.length) throw new ImportFileError('empty');
  return table;
}
