// Custom Next.js server with Socket.io support.
// Use `node server.js` (or `npm run dev:socket`) instead of `next dev` for real-time features.
// ⚠️ Incompatible with Vercel (serverless) — use Railway/Render/Fly.io or local dev only.

const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    path: '/socket.io',
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Make io available to Next.js API routes via global
  global.io = io;

  io.on('connection', (socket) => {
    console.log('[Socket.io] client connected:', socket.id);

    socket.on('join_feed', () => {
      socket.join('social_feed');
      console.log('[Socket.io] client joined social_feed:', socket.id);
    });

    socket.on('disconnect', () => {
      console.log('[Socket.io] client disconnected:', socket.id);
    });
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
    console.log('> Socket.io enabled on /socket.io');
  });
});
