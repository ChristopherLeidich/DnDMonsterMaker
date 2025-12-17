import { Router } from 'express';
import { npcController } from '../controller/NPC.controller';
import { authMiddleware, isModeratorOrAdmin } from '../middleware/auth.middleware';

const npcRoutes = Router();

npcRoutes.post('/', npcController.create);
npcRoutes.get('/', npcController.list);
npcRoutes.get('/:id', npcController.getById);
npcRoutes.put('/:id', authMiddleware, npcController.update);
npcRoutes.delete('/:id', authMiddleware, npcController.delete); // ← Authentifizierung erforderlich

export { npcRoutes };