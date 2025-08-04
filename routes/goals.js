import express from "express";
import { getGoals, addGoal, updateGoal, deleteGoal } from "../controllers/goalController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// All routes protected by auth middleware
router.get("/", auth, getGoals);          // GET all goals
router.post("/",auth, addGoal);          // POST add new goal
router.put("/:id", auth,  updateGoal);     // PUT update goal
router.delete("/:id", auth, deleteGoal);  // DELETE goal

export default router;
