import express from "express";
import {
  getLeads,
  getLeadById,
  createLead,
} from "../controllers/leadController.js";

const router = express.Router();

router.get("/", getLeads);
router.get("/:id", getLeadById);
router.post("/", createLead);

export default router;
