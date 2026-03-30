import { model, Schema } from "mongoose";

const messageSchema = new Schema(
  {
    role: {
      type: String,
      enum: ["user", "model"],
      required: true,
    },
    parts: [
      {
        text: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true },
);

const threadSchema = new Schema(
  {
    title: { type: String, require: true },
    messages: [messageSchema],
  },
  { timestamps: true },
);

const Thread = model("Thread", threadSchema);

export default Thread;
