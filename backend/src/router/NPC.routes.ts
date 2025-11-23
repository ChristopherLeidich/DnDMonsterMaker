import { Router } from "express";
import { npcController } from "../controller/NPC.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authMiddleware.verifyToken, npcController.create);
router.get("/", npcController.list);
router.get("/:id", npcController.getById);
router.put("/:id", authMiddleware.verifyToken, npcController.update);
router.delete("/:id", authMiddleware.verifyToken, npcController.delete);

export { router as npcRoutes };