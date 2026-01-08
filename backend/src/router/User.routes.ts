import { Router } from "express";
import { userController } from "../controller/User.controller";
import { authMiddleware, isAdmin } from '../middleware/auth.middleware';

const router = Router();

router.post("/", userController.create);
router.post("/login", userController.login);
router.get("/all", userController.list);
router.get("/me", authMiddleware, userController.me);
router.get("/:id/profile", authMiddleware, userController.getProfile);
router.get("/:id", authMiddleware, userController.getById);
router.get("/", authMiddleware, isAdmin, userController.list);
router.put("/:id", authMiddleware, userController.update);
router.delete("/:id", authMiddleware, userController.remove);

export { router as userRoutes };