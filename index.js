import express from "express";
import http from "http";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { Server } from "socket.io"; // bringing the main socket.io server class from socket.io package 

const app = express();
const server = http.createServer(app);
const io = new Server(server); // creates a new Socket.IO server and attaches it to your existing HTTP server

const __dirname = dirname(fileURLToPath(import.meta.url));
app.get("/", (req, res) => {
    res.sendFile(join(__dirname, "index.html")); // res.sendFile(...) tells Express to read that file and send its content to the browser when someone visits http://localhost:3000/.
    // join(__dirname, 'index.html') safely combines the folder path with the filename, resulting in the full path to index.html (e.g., /Users/yourname/project/index.html).
});

io.on("connection", (socket) => { // When a new client (browser) connects to your Socket.IO server, Socket.IO creates a unique socket object for that specific connection. This object represents one individual user/client.
    console.log("a new user connceted");

    socket.on("chat-message", (msg) => {
        io.emit('chat-message', msg);
        // console.log("message: " + msg);
    });
})

server.listen(3000, () => {
    console.log(`Server is running at port 3000`);
})