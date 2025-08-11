import express from "express";
import Board from "../models/Board.js";
import Task from "../models/task.js";
import redis from "../Utils/redisClient.js";
import { Server } from "socket.io";

export default (io: Server) => {
  const router = express.Router();

  router.post("/", async (req, res) => {
    try {
      const { title, members } = req.body;
      const board = await Board.create({ title, members });
      res.status(201).json(board);
    } catch (err) {
        console.log("err", err)
      res.status(500).json({ error: "Failed to create board" });
    }
  });

  router.post("/:boardId/task", async (req, res) => {
    try {
      const { boardId } = req.params;
      const { title, description, status } = req.body;

      const task = await Task.create({ boardId, title, description, status });

      await redis.del(`tasks:${boardId}`);

      io.to(boardId).emit("taskCreated", task);

      res.status(201).json(task);
    } catch (err) {
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  router.get("/:boardId/tasks", async (req, res) => {
    try {
      const { boardId } = req.params;
      const { status, search, sort = "desc", page = 1, limit = 10 } = req.query;

      const cacheKey = `tasks:${boardId}:${status || ""}:${search || ""}:${sort}:${page}:${limit}`;
      const cachedData = await redis.get(cacheKey);
      if (cachedData) {
        return res.json(JSON.parse(cachedData));
      }

      const query: any = { boardId };
      if (status) query.status = status;
      if (search) query.$or = [
        { title: { $regex: search as string, $options: "i" } },
        { description: { $regex: search as string, $options: "i" } }
      ];

      const tasks = await Task.find(query)
        .sort({ createdAt: sort === "asc" ? 1 : -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit));

      await redis.set(cacheKey, JSON.stringify(tasks), "EX", 60);

      res.json(tasks);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  return router;
};
