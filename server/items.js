import express from 'express';
import DataBase from 'better-sqlite3';
import { paths } from './paths.js';

const db = new DataBase(paths.itemsDb);

export function mountItemsStatic(app) {
  app.use('/images', express.static(paths.imagesDir));
}

db.prepare('CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, title TEXT, price REAL, image TEXT)').run();
db.prepare(`ATTACH DATABASE '${paths.viewsDb}' AS v`).run();
export const selectItemId = db.prepare('SELECT id FROM items WHERE id = ?');

export function readItems(){
    return db.prepare('SELECT * FROM items').all();
}

export function replaceItems(data) {
    const insertItem = db.prepare(
      `INSERT INTO items (id, title, price, image) VALUES (?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      price = excluded.price,
      image = excluded.image
    `);
    const sync = db.transaction((rows) => {
      for (const item of rows) {
        insertItem.run(item.id, item.title, item.price, item.image);
      }

      for (const { id } of db.prepare('SELECT id FROM items').all()) {
        if (!rows.some((r) => r.id === id)) {
          db.prepare('DELETE FROM items WHERE id = ?').run(id);
        }
      }
    });
    sync(data);
}

export function joinDBs(){
    return db.prepare(`
        SELECT
          i.id,
          i.title,
          i.price,
          i.image,
          COALESCE(vt.views, 0) AS views
        FROM items AS i
        LEFT JOIN v.views_table AS vt ON i.id = vt.item_id
      `).all();
}