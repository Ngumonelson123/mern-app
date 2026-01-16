require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const tasksRouter = require("./routes/tasks.js");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));

console.log("tasksRouter type:", typeof tasksRouter);

app.use("/api/tasks", tasksRouter);

// Serve React build in production (Step 9 will create /public)
app.use(express.static(path.join(__dirname, "public")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("MongoDB connected successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log("Server running on port " + PORT));
  } catch (err) {
    console.error("Mongo connection error:", err.message);
    console.error("Full error:", err);
    process.exit(1);
  }
}

start();
