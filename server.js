'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

function getOptionalKeyStatus() {
  const key = (
    process.env.OPTIONAL_AI_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    ''
  ).trim();
  return key && !key.startsWith('your_') ? 'Configured' : 'Key not set';
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        sendJson(res, 404, { ok: false, error: 'File not found' });
        return;
      }
      sendJson(res, 500, { ok: false, error: 'Failed to read file' });
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': ext === '.jpg' || ext === '.png' ? 'public, max-age=3600' : 'no-store'
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === '/health') {
    sendJson(res, 200, {
      ok: true,
      status: 'healthy',
      app: 'VyaparVaani',
      keyStatus: getOptionalKeyStatus()
    });
    return;
  }

  if (pathname === '/api/config') {
    sendJson(res, 200, {
      ok: true,
      app: 'VyaparVaani',
      shop: 'जय माँ ट्रेडर्स',
      city: 'Indore',
      keyStatus: getOptionalKeyStatus(),
      offlineReady: true
    });
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolvedPath = path.resolve(ROOT_DIR, relativePath);

  // Prevent directory traversal outside ROOT_DIR
  if (!resolvedPath.startsWith(ROOT_DIR)) {
    sendJson(res, 403, { ok: false, error: 'Forbidden' });
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (!err && stats.isFile()) {
      serveFile(res, resolvedPath);
      return;
    }

    // SPA fallback to index.html for clean navigation paths
    if (!path.extname(relativePath)) {
      serveFile(res, path.join(ROOT_DIR, 'index.html'));
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Not found' });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`VyaparVaani (Jai Maa Traders) listening on http://localhost:${PORT}`);
  console.log(`Optional AI Key status: ${getOptionalKeyStatus()}`);
});
