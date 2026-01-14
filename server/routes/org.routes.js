// server/src/routes/org.routes.js
import { Router } from "express";
import {
  createOrg,
  createRegion,
  listOrgs,
  listRegions,
} from "../controllers/org.controller.js";

const r = Router();
r.post("/orgs", createOrg);
r.get("/orgs", listOrgs);
r.post("/regions", createRegion);
r.get("/regions", listRegions);
export default r;
