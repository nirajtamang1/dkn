// server/src/routes/search.routes.js
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { search } from "../controllers/search.controller.js";

const r = Router();
r.get("/", requireAuth(), search);
export default r;
