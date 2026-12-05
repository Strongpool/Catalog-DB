import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function filePath(...parts) {
  return path.join(__dirname, ...parts).replace(/\\/g, '/');
}

export const paths = {
  imagesDir: filePath('images'),
  viewsDb: filePath('views.db'),
  itemsDb: filePath('items.db'),
};