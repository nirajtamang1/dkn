// server/src/routes/governance.routes.js
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  auditLogs,
  createPolicy,
  listPolicies,
} from "../controllers/governance.controller.js";

const r = Router();
r.get(
  "/audits",
  requireAuth(["GovernanceCouncil", "Leadership", "SystemAdmin"]),
  auditLogs
);
r.get(
  "/policies",
  requireAuth(["GovernanceCouncil", "Leadership", "SystemAdmin"]),
  listPolicies
);
r.post(
  "/policies",
  requireAuth(["GovernanceCouncil", "SystemAdmin"]),
  createPolicy
);
export default r;
