import { Router } from "express";
import * as userServices from "./user.services.js";

const router = Router();

router.post("/signup", userServices.signupUser);

router.put("/:id", userServices.updateUserById);

router.get("/email", userServices.getUserByEmail);

router.get("/:id", userServices.getUserByIdExcludingRole);  

export default router;
