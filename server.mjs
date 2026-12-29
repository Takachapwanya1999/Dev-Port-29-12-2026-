import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.dirname(fileURLToPath(import.meta.url));
const content = { '/': 'index.html', '/index.html': 'index.html', '/styles.css': 'styles.css', '/app.js': 'app.js', '/takafakare.png': 'takafakare.png' };
for (const file of ['ChapTech-Horizontal.svg', 'ChapTech-Horizontal-DarkBG.svg', 'ChapTech-Symbol.svg']) {
  content['/' + file] = file;
}
for (const file of ['rusetat.jpg', 'clippulse.jpg', 'travel.jpg', 'smartdeals.jpg']) {
  content['/' + file] = file;
}
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png' };
const port = Number(process.env.PORT || 5173);
const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end('Method not allowed'); return; }
  const file = Object.hasOwn(content, pathname) && content[pathname];
  if (!file) { res.writeHead(404).end('Not found'); return; }
  try {
    const bytes = await readFile(path.join(root, file));
    res.writeHead(200, {'Content-Type': types[path.extname(file)], 'X-Content-Type-Options': 'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch { res.writeHead(500).end('Unable to read file'); }
});
server.listen(port, '127.0.0.1', () => console.log('Dev-pot: http://localhost:' + port));
