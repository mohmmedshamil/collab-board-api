import express from "express";
import http from "http";
import mongoose from "mongoose";
import cors from "cors";
import { Server } from "socket.io";
import dotenv from "dotenv";
import boardRoutes from "./routes/boards.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Socket.io connection
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("joinBoard", (boardId) => {
    console.log("boardId", boardId);
    socket.join(boardId);
    console.log(`User joined board ${boardId}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// Routes
app.use("/boards", boardRoutes(io));

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/collab-board")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
