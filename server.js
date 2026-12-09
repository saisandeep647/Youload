import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const indexPath = path.join(__dirname, 'Index.html');

app.get(['/', '/index.html', '/Index.html'], (_req, res) => {
  res.sendFile(indexPath);
});

app.use(express.static(__dirname, { index: 'Index.html' }));

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
