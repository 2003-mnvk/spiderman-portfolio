
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import serverless from "serverless-http";

import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "https://karthikeya-portfolio.amplify.app",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Web-Slinger API is running 🕷️",
  });
});

app.use("/api/contact", contactRoutes);

let dbConnectionPromise;

const handler = serverless(app);

export const lambdaHandler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  if (!dbConnectionPromise) {
    dbConnectionPromise = connectDB().catch((error) => {
      dbConnectionPromise = null;
      throw error;
    });
  }

  await dbConnectionPromise;

  return handler(event, context);
};
