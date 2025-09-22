import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import stepRoutes from "./routes/stepRoutes.js";
import helpRoutes from "./routes/helpRoutes.js";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/steps", stepRoutes);
app.use("/api/help", helpRoutes);

export default app;
