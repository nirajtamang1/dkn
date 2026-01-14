// server/src/routes/assets.routes.js
import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  createAsset,
  getAsset,
  listMyAssets,
} from "../controllers/assets.controller.js";

const r = Router();
r.get("/mine", requireAuth(), listMyAssets);
r.post(
  "/",
  requireAuth(["Consultant", "SeniorConsultant"]),
  upload.single("file"),
  createAsset
);
r.get("/:id", requireAuth(), getAsset);
export default r;
