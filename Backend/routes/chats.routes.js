import { Router } from "express";
import { handleGetChats } from "../controllers/chats.controller.js";

const router = Router();

router.get("/", handleGetChats);

export default router;
