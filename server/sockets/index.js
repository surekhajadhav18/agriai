export function configureSockets(io) {
  io.on('connection', (socket) => {
    socket.emit('connected', { message: 'AGRI-AI realtime channel connected' });
  });
}
