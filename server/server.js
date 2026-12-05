import express from 'express';
import cors from 'cors';
import { getWires } from './wires.js';
import { readAllViews, readView, incrementView } from './views.js';
import { readItems, replaceItems, joinDBs, mountItemsStatic } from './items.js';
import { checkIdValid } from './validate.js';
const app = express();

app.use(cors({origin: 'http://127.0.0.1:5500'}));
app.use(express.json());
mountItemsStatic(app);

app.get('/items', (req, res) => {
  return res.json(readItems());
});

app.get('/views', (req, res) => {
  res.json(readAllViews());
});

app.get('/stats', (req, res) => {
  
  return res.json(joinDBs());
});

app.get('/views/:id', checkIdValid, (req, res) => {
  res.json({ item_id: req.id, views: readView(req.id) });
});

app.post('/views/:id', checkIdValid, (req, res) => {
    const views = incrementView(req.id);
    res.json({ item_id: req.id, views });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

const remoteData = await getWires();
replaceItems(remoteData);

app.listen(3000, () => {
  console.log('http://127.0.0.1:3000 is active!');
});