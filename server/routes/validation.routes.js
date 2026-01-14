// server/src/routes/validation.routes.js
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { decide, queue } from "../controllers/validation.controller.js";

const r = Router();
r.get("/queue", requireAuth(["SeniorConsultant", "KnowledgeChampion"]), queue);
r.post(
  "/:id/decision",
  requireAuth(["SeniorConsultant", "KnowledgeChampion"]),
  decide
);
export default r;
