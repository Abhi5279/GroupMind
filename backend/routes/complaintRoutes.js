import express from "express";
import { raiseComplaint} from "../controllers/complaintController.js";

const router = express.Router();

// POST complaint
router.post("/", raiseComplaint);

// (Optional) GET all complaints for admin/leader view
// router.get("/", getComplaints);

export default router;
