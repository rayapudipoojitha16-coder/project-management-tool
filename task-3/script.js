const socket = io();

function sendMessage() {
    const msg = document.getElementById("message").value;
    socket.emit("chatMessage", msg);
}

socket.on("chatMessage", (msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    document.getElementById("messages").appendChild(li);
});