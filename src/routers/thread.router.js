import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import {
  add_to_thread,
  delete_thread,
  get_all_threads,
  get_thread,
} from "../controllers/thread.controller.js";

const threadRouter = express.Router();

threadRouter
  .route("/threads")
  .post(asyncHandler(add_to_thread))
  .get(asyncHandler(get_all_threads))
  .delete(asyncHandler(delete_thread));

threadRouter.route("/threads/:threadId").get(asyncHandler(get_thread));

export default threadRouter;
