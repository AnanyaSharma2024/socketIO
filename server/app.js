import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";

const port = 3000;

const app = express();
const server = createServer(app);

// Create Socket.IO server with CORS enabled for the Vite dev server
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Enable CORS for Express routes
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
}));

app.get("/", (req, res) => {
    res.send("Hello World!");
});

io.on("connection", (socket) => {
    console.log("A user connected");
    console.log("id", socket.id);
    socket.emit("message", "Welcome to the server!");
    socket.broadcast.emit("message", "A new user has joined the chat");
    socket.on("message", (msg) => {
        console.log("message received", msg);
        // broadcast to other connected clients
        socket.broadcast.emit("message", msg);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    });
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});