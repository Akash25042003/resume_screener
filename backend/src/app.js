import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import resumeRoutes from "./routes/resume.routes.js";
import authRoutes from "./routes/auth.routes.js"



dotenv.config()
const app =express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/resume",resumeRoutes);
app.use("/api/auth", authRoutes);

export default app;