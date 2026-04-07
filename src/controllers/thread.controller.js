import mongoose, { Types } from "mongoose";
import Thread from "../models/Threads.js";
import { get_gemini_response } from "../utils/gemini_calls.js";
import { status } from "http-status";

export async function add_to_thread(req, res) {
  if (req.body == undefined) throw Error("Body required");

  const { prompt, threadId } = req.body;

  if (prompt == undefined) throw Error("Please send prompt");

  let thread;
  if (threadId != undefined) {
    thread = await Thread.aggregate([
      { $match: { _id: new mongoose.Types.ObjectId(threadId) } },
      {
        $project: {
          title: 1,
          messages: {
            $map: {
              input: "$messages",
              as: "message",
              in: {
                role: "$$message.role",
                parts: {
                  $map: {
                    input: "$$message.parts",
                    as: "part",
                    in: { text: "$$part.text" },
                  },
                },
              },
            },
          },
        },
      },
    ]);

    if (thread.length == 0 || thread == undefined)
      throw Error(status.NOT_FOUND);

    thread = thread[0];

    const gemini_response = await get_gemini_response(prompt, thread.messages);

    thread = await Thread.findByIdAndUpdate(
      threadId,
      {
        $push: {
          messages: {
            $each: [
              { role: "user", parts: [{ text: prompt }] },
              gemini_response,
            ],
          },
        },
      },
      { new: true },
    );
  } else {
    thread = new Thread({
      title: prompt,
      messages: { role: "user", parts: [{ text: prompt }] },
    });

    const gemini_response = await get_gemini_response(prompt);

    thread.messages.push(gemini_response);
    await thread.save();
  }

  res.status(201).json({
    status: 201,
    message: "success",
    data: thread,
  });
}

export async function get_all_threads(req, res) {
  const threads = await Thread.find().sort({ updatedAt: -1 });

  if (threads == undefined || threads.length == 0)
    throw Error(status.NOT_FOUND);

  res.status(201).json({
    message: status["201_MESSAGE"],
    data: threads,
    status: 201,
  });
}

export async function get_thread(req, res) {
  if (req.params == undefined || req.params.threadId == undefined)
    throw new Error(status.BAD_REQUEST);

  const thread = await Thread.findById(req.params.threadId);

  if (thread == undefined || thread == null) throw Error(status.NOT_FOUND);

  res.status(201).json({
    message: status["201_MESSAGE"],
    data: thread,
    status: 201,
  });
}

export async function delete_thread(req, res) {
  if (req.body == undefined) throw new Error(status[400]);

  const { threadId } = req.body;

  if (threadId == undefined) throw new Error(status[400]);

  let thread = await Thread.findByIdAndDelete(new Types.ObjectId(threadId));

  if (thread == undefined) throw new Error(status[404]);

  res.status(204).json({
    status: status["204_NAME"],
    message: status["204_MESSAGE"],
    data: thread,
  });
}
