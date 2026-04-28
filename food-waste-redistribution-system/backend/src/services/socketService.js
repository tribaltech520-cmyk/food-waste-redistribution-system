let ioInstance = null;

export function initializeSocket(io) {
  ioInstance = io;

  io.on("connection", (socket) => {
    const { role, userId } = socket.handshake.query;

    if (role) {
      socket.join(`role:${role}`);
    }

    if (userId) {
      socket.join(`user:${userId}`);
    }

    socket.emit("system:ready", { message: "Realtime channel connected." });
  });
}

export function emitToRole(role, eventName, payload) {
  if (!ioInstance) {
    return;
  }

  ioInstance.to(`role:${role}`).emit(eventName, payload);
}

export function emitToUser(userId, eventName, payload) {
  if (!ioInstance || !userId) {
    return;
  }

  ioInstance.to(`user:${userId}`).emit(eventName, payload);
}

export function emitBroadcast(eventName, payload) {
  if (!ioInstance) {
    return;
  }

  ioInstance.emit(eventName, payload);
}
