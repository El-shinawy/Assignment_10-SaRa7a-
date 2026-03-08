import { Router } from "express";
import * as userService from "./user.service.js"
const router = Router();

router.get("/:id" , userService.getprofile )

export default router;