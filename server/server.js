import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { configureSockets } from './sockets/index.js';

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: env.corsOrigin.split(','), credentials: true } });
app.set('io', io);
configureSockets(io);

connectDB()
  .then(() => server.listen(env.port, () => console.log(`AGRI-AI server running on ${env.port}`)))
  .catch((error) => {
    console.error('Startup failed', error);
    process.exit(1);
  });
