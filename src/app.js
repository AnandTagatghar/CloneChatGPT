import express from "express";
import threadRouter from "./routers/thread.router.js";
import cors from "cors";

const app = express();

app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ extended: true, limit: "40kb" }));
app.use(cors());

app.use("/api/v1", threadRouter);

export default app;
