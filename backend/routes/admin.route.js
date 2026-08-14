import express from "express";
import { getStats } from "../controllers/user.controller.js";
import {
  deleteQuiz,
  getAllQuizzes,
  uploadQuiz,
} from "../controllers/admin.controller.js";
import { isAdmin } from "../middlewares/auth.js";

const router = express.Router();

router.post("/upload-quiz", isAdmin, uploadQuiz);

router.get("/stats", getStats);
router.get("/quizzes", getAllQuizzes);
router.delete("/quiz/:id", isAdmin, deleteQuiz);

export default router;
