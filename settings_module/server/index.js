import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import settingsRoutes from "./routes/settings.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(helmet());

const frontendUrl = process.env.FRONTEND_URL ? process.env.FRONTEND_URL : true;
const useCredentials = Boolean(process.env.FRONTEND_URL);


app.use(
  cors({
    origin: frontendUrl,
    credentials: useCredentials,
  })
);

app.use(express.json());

// Auth routes (NO auth middleware needed for token generation)
app.use("/api/auth", authRoutes);

// Settings routes (WITH auth middleware)
app.use("/api/settings", settingsRoutes);

// global error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
