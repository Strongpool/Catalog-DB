import * as XLSX from 'xlsx';

const PUBLIC_KEY = 'https://disk.yandex.ru/i/-xY7u7Oz5wE94g';

async function downloadPublicFile(publicKey) {
  const metaUrl =
    'https://cloud-api.yandex.net/v1/disk/public/resources/download?' +
    new URLSearchParams({ public_key: publicKey });

  const metaRes = await fetch(metaUrl);
  if (!metaRes.ok) {
    throw new Error(`Yandex meta failed: ${metaRes.status}`);
  }
  const { href } = await metaRes.json();
  if (!href) {
    throw new Error('No download href from Yandex Disk');
  }

  const fileRes = await fetch(href);
  if (!fileRes.ok) {
    throw new Error(`Yandex download failed: ${fileRes.status}`);
  }
  return Buffer.from(await fileRes.arrayBuffer());
}

function parseXlsx(buffer) {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet);

  return rows.map((row) => ({
    id: Number(row.ID),
    title: String(row.NAME ?? '').trim(),
    price: Number(row.PRICE),
    image: String(row.IMAGE ?? '').trim(),
  }));
}

export async function getWires() {
  const buffer = await downloadPublicFile(PUBLIC_KEY);
  return parseXlsx(buffer);
}
