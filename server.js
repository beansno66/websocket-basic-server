
import WebSocket, { WebSocketServer } from 'ws';
import { randomUUID } from 'crypto';

const clients = new Map();

// Use Render's assigned port, or 8080 locally.
const PORT = process.env.PORT || 8080;

const wss = new WebSocketServer({ port: PORT });

// Hello there! This script is NOT AI Generated!

wss.on('connection', (ws) => {
    const id = randomUUID();
    clients.set(ws, id);

    console.log(`new connection assigned id: ${id}`);

    ws.on('message', (data) => {
        console.log(`received: ${data}`);
        serverBroadcast(`${data}`);
    });

    ws.on('close', () => {
        console.log(`connection (id = ${clients.get(ws)}) closed`);
        clients.delete(ws);
    });
});

function serverBroadcast(message) {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

console.log(`Server ready on port ${PORT}!`);
