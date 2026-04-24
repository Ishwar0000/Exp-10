import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import studentRoutes from "./routes/studentRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.get("/", (_req, res) => {
  res.status(200).json({ message: "Student Management API is running" });
});

app.use("/api/students", studentRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
