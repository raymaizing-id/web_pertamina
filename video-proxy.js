/**
 * Simple Video Proxy Server
 * Streams video files to prevent IDM detection
 * Run with: node video-proxy.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8082;
const VIDEO_DIR = path.join(__dirname, 'assets', 'videos');

// MIME types
const mimeTypes = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.avi': 'video/x-msvideo',
  '.mov': 'video/quicktime'
};

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Range');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const videoName = parsedUrl.query.v;

  if (!videoName) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Missing video parameter');
    return;
  }

  // Security: prevent directory traversal
  const safeVideoName = path.basename(videoName);
  const videoPath = path.join(VIDEO_DIR, safeVideoName);

  // Check if file exists
  if (!fs.existsSync(videoPath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Video not found');
    return;
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const ext = path.extname(videoPath);
  const mimeType = mimeTypes[ext] || 'application/octet-stream';

  // Handle range requests for video seeking
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(videoPath, { start, end });

    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': mimeType,
      'Content-Disposition': 'inline',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache'
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      'Content-Length': fileSize,
      'Content-Type': mimeType,
      'Content-Disposition': 'inline',
      'X-Content-Type-Options': 'nosniff',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache'
    };

    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
});

server.listen(PORT, () => {
  console.log(`Video Proxy Server running on http://localhost:${PORT}`);
  console.log(`Example: http://localhost:${PORT}/?v=hero-bg.mp4`);
});
