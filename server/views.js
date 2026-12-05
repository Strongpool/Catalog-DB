import Database from 'better-sqlite3';
import { paths } from './paths.js';
import { UEBAN_COLUMN, uebanBorn } from './ueban.js';
const db = new Database(paths.viewsDb);

db.prepare(`
  CREATE TABLE IF NOT EXISTS views_table (
    item_id INTEGER PRIMARY KEY,
    views INTEGER NOT NULL DEFAULT 0
  )
`).run();

db.prepare('CREATE INDEX IF NOT EXISTS idx_views ON views_table (views)').run();

const cols = db.prepare('pragma table_info(views_table)').all();

const hasUeban = cols.some((col) => col.name === UEBAN_COLUMN);

if (!hasUeban) {
  db.prepare(
    `ALTER TABLE views_table ADD COLUMN ${UEBAN_COLUMN} INTEGER`
  ).run();
}

const selectAll = db.prepare('SELECT item_id, views FROM views_table');
const selectOne = db.prepare('SELECT views FROM views_table WHERE item_id = ?');
const upsertInc = db.prepare(`
  INSERT INTO views_table (item_id, views, last_seen_at) VALUES (?, 1, ?)
  ON CONFLICT(item_id) DO UPDATE SET
  views = views + 1,
  last_seen_at = excluded.last_seen_at
`);

export function readAllViews() {
  const rows = selectAll.all();
  return Object.fromEntries(rows.map((r) => [String(r.item_id), r.views]));
}

export function readView(itemId) {
  const row = selectOne.get(itemId);
  return row ? row.views : 0;
}

export function incrementView(itemId) {
  upsertInc.run(itemId, uebanBorn());
  return readView(itemId);
}
