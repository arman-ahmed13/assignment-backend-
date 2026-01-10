import express from "express";
const router = express.Router();

import profileController from "./../controllers/profile.controller.js";
import { validateUser } from "../middlewares/validation.middleware.js";

router.get("/allUser", validateUser, profileController.allUser);
router.get("/singleUser/:id", validateUser, profileController.singleUser);
router.put("/updateUser/:id", validateUser, profileController.updateUser);
router.delete("/deleteUser/:id", validateUser, profileController.deleteUser);

export default router;
