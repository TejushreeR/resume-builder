import { Router } from "express";
import {
  start,
  createResume,
  getALLResume,
  getResume,
  updateResume,
  removeResume,
} from "../controller/resume.controller.js";
// import { isUserAvailable } from "../middleware/auth.js"; // keep commented for now

const router = Router();

// ✅ TEST ROUTE
router.get("/", start);

// ✅ CREATE
router.post("/createResume", createResume);

// ✅ GET ALL
router.get("/getAllResume", getALLResume);

// ✅ GET ONE
router.get("/getResume", getResume);

// ✅ UPDATE
router.put("/updateResume", updateResume);

// ✅ DELETE
router.delete("/removeResume", removeResume);

export default router;