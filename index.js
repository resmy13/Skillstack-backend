import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/auth.js";
import goalRoutes from "./routes/goals.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: "https://skilltrackerapp.netlify.app",
  credentials: true,
}
             
  
));

// Connect Database
connectDB();

// Routes
app.get("/", (req, res) => res.send("Skill Tracker Backend Running!"));
app.use("/api/auth", authRoutes);
app.use("/api/goals", goalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
