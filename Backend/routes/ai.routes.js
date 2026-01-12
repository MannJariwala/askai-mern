import { Router } from "express";
import { handlePOSTRequest } from "../controllers/ai.controller.js";

const router = Router();

router.post("/", handlePOSTRequest);

export default router;
