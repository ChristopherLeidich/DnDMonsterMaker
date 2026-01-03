import { Router } from "express";
import { userController } from "../controller/User.controller";
import { authMiddleware, isAdmin } from '../middleware/auth.middleware';

const router = Router();

// Public: Registrierung
router.post("/", userController.create);

// Public: Login
router.post("/login", userController.login);

// Nur zu Testzwecken (später entfernen oder mit Admin schützen)
router.get("/all", userController.list);

// Geschützt: Aktueller User (braucht nur Token)
router.get("/me", authMiddleware, userController.me);

// Geschützt: User Profile abrufen (eigener Account oder Admin)
router.get("/:id/profile", authMiddleware, userController.getProfile);

// Geschützt: Einzelnen User anzeigen (eigener Account oder Admin)
router.get("/:id", authMiddleware, userController.getById);

// Geschützt: Alle User auflisten (nur Admins)
router.get("/", authMiddleware, isAdmin, userController.list);

// Geschützt: User aktualisieren (eigener User oder Admin)
router.put("/:id", authMiddleware, userController.update);

// Geschützt: User löschen (Admin oder eigener User)
router.delete("/:id", authMiddleware, userController.remove);

export { router as userRoutes };