// Minimal RFC-4180 CSV parser (handles quoted fields, commas, and newlines)
export function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field.trim());
        if (row.some((c) => c !== '')) rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field.trim());
        if (row.some((c) => c !== '')) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  row.push(field.trim());
  if (row.some((c) => c !== '')) rows.push(row);
  return rows;
}

export async function fetchSheetCatalog(csvUrl) {
  const res = await fetch(csvUrl, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Sheet fetch failed (${res.status})`);
  }
  const text = await res.text();
  const rows = parseCSV(text);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.toLowerCase().trim());
  const idx = (name) => headers.indexOf(name);

  const iCategory = idx('category');
  const iTitle = idx('title');
  const iBrand = idx('brand');
  const iPrice = idx('price');
  const iUrl = idx('url');
  const iImage = idx('image');
  const iSubtitle = idx('subtitle');
  const iNote = idx('note');
  const iIsNew = idx('isnew') !== -1 ? idx('isnew') : idx('new');

  return rows
    .slice(1)
    .map((r, rowIdx) => {
      const title = iTitle >= 0 ? r[iTitle] : '';
      const category = iCategory >= 0 ? r[iCategory] : '';
      if (!title || !category) return null;

      const rawNew = iIsNew >= 0 ? (r[iIsNew] || '').toLowerCase() : '';
      return {
        id: `sheet-${rowIdx + 1}`,
        category,
        title,
        brand: (iBrand >= 0 && r[iBrand]) || '',
        price: (iPrice >= 0 && r[iPrice]) || '',
        url: (iUrl >= 0 && r[iUrl]) || '',
        image: (iImage >= 0 && r[iImage]) || '',
        subtitle: (iSubtitle >= 0 && r[iSubtitle]) || '',
        note: (iNote >= 0 && r[iNote]) || '',
        isNew: rawNew === 'true' || rawNew === 'yes' || rawNew === '1',
      };
    })
    .filter(Boolean);
}
