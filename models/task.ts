import mongoose, { Schema, Document } from "mongoose";

export interface ITask extends Document {
  boardId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  createdAt: Date;
}

const TaskSchema = new Schema<ITask>({
  boardId: { type: mongoose.Schema.Types.ObjectId, ref: "Board", required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["todo", "in-progress", "done"], default: "todo" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ITask>("Task", TaskSchema);
