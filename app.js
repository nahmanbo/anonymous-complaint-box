import express from "express";
import complaintsRouter from "./routes/complaints.js";
import { logger } from "./utils/loggerHelper.js";

const PORT = 1212;
const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/riddles", complaintsRouter);

// Start Server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
