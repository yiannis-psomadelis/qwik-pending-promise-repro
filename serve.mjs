import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import render from './server/entry.ssr.js';

createServer(async (req, res) => {
  if (req.url === '/') {
    res.setHeader('content-type', 'text/html');
    await render({ stream: res });
    return res.end();
  }
  try {
    const file = await readFile('dist' + req.url);
    res.setHeader(
      'content-type',
      req.url.endsWith('.js') ? 'text/javascript' : 'application/json',
    );
    res.end(file);
  } catch {
    res.writeHead(404).end();
  }
}).listen(3000, () => console.log('http://localhost:3000'));
