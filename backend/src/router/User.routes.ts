import { Router } from "express";
import { userController } from "../controller/User.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Public: Registrierung
router.post("/", userController.create);

router.get("/all", userController.list); // Nur zu Testzwecken, später entfernen

// Geschützt: alle User auflisten (nur Admins)
router.get("/", authMiddleware.verifyToken, authMiddleware.isAdmin, userController.list);

// Geschützt: einzelnen User anzeigen (eigener Account oder Admin)
router.get("/:id", authMiddleware.verifyToken, userController.getById);

router.get("/me", authMiddleware.verifyToken, userController.me);

router.get("/:id/profile", authMiddleware.verifyToken, userController.getProfile);

router.post("/login", userController.login);

// Optional (implementieren in user.controller.ts wenn gewünscht):
// - Update (nur eigener User oder Admin)
router.put("/:id", authMiddleware.verifyToken, userController.update);
// - Delete (nur Admin oder eigener User)
router.delete("/:id", authMiddleware.verifyToken, userController.remove);

export { router as userRoutes };
