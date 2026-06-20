const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(__dirname));

io.on("connection", (socket) => {
    socket.on("chatMessage", (msg) => {
        io.emit("chatMessage", msg);
    });
});

server.listen(3000, () => {
    console.log("Server Running");
});