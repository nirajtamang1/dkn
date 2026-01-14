// server/src/routes/training.routes.js
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  createTraining,
  listTraining,
} from "../controllers/training.controller.js";

const r = Router();
r.get("/", requireAuth(), listTraining);
r.post("/", requireAuth(["KnowledgeChampion"]), createTraining);
export default r;
