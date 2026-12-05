import { selectItemId } from './items.js';

export function checkIdValid(req, res, next) {
    req.id = Number(req.params.id);
    if (!Number.isInteger(req.id) || req.id <= 0) {
      res.status(400).json({ error: 'Invalid id' });
    } else if (!selectItemId.get(req.id)) {
      res.status(404).json({ error: 'Item not found' });
    } else {
      next();
    }
  }