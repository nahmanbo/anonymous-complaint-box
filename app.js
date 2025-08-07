import express from "express";
import complaintsRouter from "./routes/complaints.js";
import { logger } from "./utils/loggerHelper.js";

const PORT = process.env.PORT || 1212;
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(express.json());
app.use(logger);

// Routes
app.use("/", complaintsRouter);

// Start Server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
