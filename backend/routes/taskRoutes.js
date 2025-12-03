import express from "express";
import { createTask, markComplete, getMemberTasks,aiAssignTask , analyzeTasksWithAI , getAllTasksWithStatus} from "../controllers/taskController.js";

const router = express.Router();


router.post("/", createTask);


router.post("/ai-assign", aiAssignTask);


router.patch("/:taskId/complete", markComplete);


router.get("/member/:memberId", getMemberTasks);

router.post("/analyze", analyzeTasksWithAI);

router.get("/all", getAllTasksWithStatus);



export default router;
