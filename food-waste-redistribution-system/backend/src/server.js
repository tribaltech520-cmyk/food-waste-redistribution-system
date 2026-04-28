import http from "http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { seedDemoData } from "./services/seedService.js";
import { initializeSocket } from "./services/socketService.js";

const app = createApp();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: env.clientUrl,
    credentials: true,
  },
});

initializeSocket(io);

async function bootstrap() {
  await connectDatabase();
  await seedDemoData();

  server.listen(env.port, () => {
    console.log(`Backend running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start the backend.", error);
  process.exit(1);
});
