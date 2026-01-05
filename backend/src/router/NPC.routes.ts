import { Router } from 'express';
import { npcController } from '../controller/NPC.controller';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth.middleware';

const npcRoutes = Router();

npcRoutes.post('/', authMiddleware, npcController.create);
npcRoutes.get('/', optionalAuthMiddleware, npcController.list);
npcRoutes.get('/:id', optionalAuthMiddleware, npcController.getById);
npcRoutes.put('/:id', authMiddleware, npcController.update);
npcRoutes.delete('/:id', authMiddleware, npcController.delete); // ← Authentifizierung erforderlich

export { npcRoutes };