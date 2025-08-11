import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Connected to server");

  socket.emit("joinBoard", "68989b4658d6c91791ab169f");
});

socket.on("taskCreated", (task) => {
  console.log("New task created:", task);
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});
