import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import resumeRoutes from "./routes/resume.routes.js";
import authRoutes from "./routes/auth.routes.js";
import jobRoutes from "./routes/job.routes.js";



dotenv.config()
const app =express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/api/resume",resumeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/job", jobRoutes);

export default app;