import { Router } from "express";
import { userController } from "../controller/User.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Public: Registrierung
router.post("/", userController.create);

router.get("/all", userController.list); // Nur zu Testzwecken, später entfernen

// Geschützt: alle User auflisten (nur Admins)
router.get("/", authMiddleware.verifyToken, authMiddleware.isAdmin, userController.list);

router.get("/me", authMiddleware.verifyToken, userController.me);

router.post("/login", userController.login);

router.get("/:id", authMiddleware.verifyToken, userController.getById);



router.get("/:id/profile", authMiddleware.verifyToken, userController.getProfile);

router.patch("/:id/role", authMiddleware.verifyToken, authMiddleware.isAdmin, userController.updateRole);

router.put("/:id", authMiddleware.verifyToken, userController.update);

router.delete("/:id", authMiddleware.verifyToken, userController.remove);

export { router as userRoutes };
