import express from "express";

import { invite } from "../controllers/invite.controller.js";
import { validateUser } from '../middleware/auth.middleware.js';



const router = express.Router();


router.post("/invite", validateUser, invite);

export default router;