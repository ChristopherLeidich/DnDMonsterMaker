import { Router } from "express";
import { userController } from "../controller/User.controller";
import { authMiddleware, isAdmin } from '../middleware/auth.middleware';

const router = Router();

// Public: Registrierung
router.post("/", userController.create);

router.get("/all", userController.list); // Nur zu Testzwecken, später entfernen

// Geschützt: alle User auflisten (nur Admins)
router.get("/", authMiddleware, isAdmin, userController.list);

// Geschützt: einzelnen User anzeigen (eigener Account oder Admin)
router.get("/:id", authMiddleware, userController.getById);

router.get("/me", authMiddleware, userController.me);

router.get("/:id/profile", authMiddleware, userController.getProfile);

router.post("/login", userController.login);

// Optional (implementieren in user.controller.ts wenn gewünscht):
// - Update (nur eigener User oder Admin)
router.put("/:id", authMiddleware, userController.update);
// - Delete (nur Admin oder eigener User)
router.delete("/:id", authMiddleware, userController.remove);

export { router as userRoutes };
