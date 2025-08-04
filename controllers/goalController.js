import Goal from "../models/Goal.js";

// @desc Get all goals for logged-in user
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Add a new goal
export const addGoal = async (req, res) => {
  const { skillName, resourceType, platform, progress, hoursSpent, difficulty, notes } = req.body;
  try {
    const goal = await Goal.create({
      user: req.user,
      skillName,
      resourceType,
      platform,
      progress,
      hoursSpent,
      difficulty,
      notes
    });
    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Update goal
export const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true }
    );
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    res.json(goal);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Delete goal
export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user });
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    res.json({ message: "Goal deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
