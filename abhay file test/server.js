require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const connectDB = require("./utils/db");

const app = express();
const server = http.createServer(app);

app.use(express.json());

connectDB();

const io = new Server(server, {
    cors: { origin: "*" } 
});
app.set("io", io);

io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
})

app.use("/api/auth", require("./routes/authRoutes"));   
app.use("/api/notes", require("./routes/Protected&noteRoutes")); 

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));