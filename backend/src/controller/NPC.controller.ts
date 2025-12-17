import { Response } from 'express';
import { MainDataSource } from '../data-source';
import { NPC } from '../entity/main_entities/NPC';
import { NPC_Traits } from '../entity/main_entities/NPC_Traits';
import { NPC_Actions } from '../entity/main_entities/NPC_Actions';
import { AuthRequest } from '../middleware/auth.middleware';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'your_jwt_secret'; // Holen Sie sich das Secret aus Ihrer Konfiguration

export const npcController = {
    async create(req: any, res: Response) {
        try {
            const npcRepository = MainDataSource.getRepository(NPC);
            
            // ✅ createdByUserId ist optional (null wenn nicht eingeloggt)
            const npc = await npcRepository.save({
                ...req.body,
                createdByUserId: req.user?.id || null
            });
            
            console.log(`NPC created by ${req.user?.username || 'Anonymous'}`);
            res.status(201).json(npc);
        } catch (err) {
            console.error('Create NPC error:', err);
            res.status(400).json({ error: 'Could not create NPC' });
        }
    },

    async list(req: AuthRequest, res: Response) {
        try {
            let query = MainDataSource.getRepository(NPC).createQueryBuilder('npc');
            
            // ✅ Nur öffentliche NPCs ODER eigene private NPCs
            if (req.user?.id) {
                // Eingeloggt: öffentliche + eigene + (Admin/Moderator sehen alle)
                if (['admin', 'moderator'].includes(req.user?.role || '')) {
                    // Admin/Moderator sehen ALLE NPCs
                    query = query.orderBy('npc.name', 'ASC');
                } else {
                    // Normale User sehen: öffentliche + eigene
                    query = query.where(
                        '(npc.public = true OR npc.createdByUserId = :userId)',
                        { userId: req.user.id }
                    ).orderBy('npc.name', 'ASC');
                }
            } else {
                // Nicht eingeloggt: nur öffentliche
                query = query.where('npc.public = true')
                    .orderBy('npc.name', 'ASC');
            }
            
            const npcs = await query.getMany();
            res.json(npcs);
        } catch (err) {
            console.error('List NPCs error:', err);
            res.status(500).json({ error: 'Failed to fetch NPCs' });
        }
    },

    async getById(req: AuthRequest, res: Response) {
        try {
            const npc = await MainDataSource.getRepository(NPC).findOne({
                where: { id: req.params.id },
                relations: ['traits', 'actions', 'attributes', 'speed', 'skills', 'senses']
            });
            
            if (!npc) return res.status(404).json({ error: 'Not found' });
            
            // ✅ Nur prüfen wenn private
            if (!npc.public && npc.createdByUserId !== req.user?.id && !['admin', 'moderator'].includes(req.user?.role || '')) {
                return res.status(403).json({ error: 'Not authorized to view this NPC' });
            }
            
            res.json(npc);
        } catch (err) {
            console.error('Get NPC error:', err);
            res.status(500).json({ error: 'Failed to fetch NPC' });
        }
    },

    async update(req: AuthRequest, res: Response) {
        try {
            const npcRepository = MainDataSource.getRepository(NPC);
            let npc = await npcRepository.findOneBy({ id: req.params.id });
            
            if (!npc) return res.status(404).json({ error: 'Not found' });

            // ✅ Nur Besitzer oder Admin/Moderator darf updaten
            if (npc.createdByUserId !== req.user?.id && !['admin', 'moderator'].includes(req.user?.role || '')) {
                return res.status(403).json({ error: 'Not authorized to update this NPC' });
            }

            npcRepository.merge(npc, req.body);
            const updatedNPC = await npcRepository.save(npc);
            console.log(`NPC ${npc.id} updated by ${req.user?.username}`);
            res.json(updatedNPC);
        } catch (err) {
            console.error('Update NPC error:', err);
            res.status(500).json({ error: 'Failed to update NPC' });
        }
    },

    async delete(req: AuthRequest, res: Response) {
        try {
            const npcRepository = MainDataSource.getRepository(NPC);
            const traitsRepository = MainDataSource.getRepository(NPC_Traits);
            const actionsRepository = MainDataSource.getRepository(NPC_Actions);
            
            const npcId = req.params.id;
            
            // NPC finden
            const npc = await npcRepository.findOne({ where: { id: npcId } });
            if (!npc) {
                return res.status(404).json({ error: 'NPC not found' });
            }

            // ✅ Authorization Check
            const isOwner = npc.createdByUserId === req.user?.id;
            const isModerator = ['admin', 'moderator'].includes(req.user?.role || '');

            if (!isOwner && !isModerator) {
                console.error(`Unauthorized delete attempt by ${req.user?.username} for NPC ${npcId}`);
                return res.status(403).json({ error: 'Not authorized to delete this NPC' });
            }

            // Traits löschen
            await traitsRepository.delete({ npc: { id: npcId } });
            
            // Actions löschen
            await actionsRepository.delete({ npc: { id: npcId } });
            
            // NPC löschen
            const deleteResult = await npcRepository.delete(npcId);
            
            if (deleteResult.affected === 0) {
                return res.status(404).json({ error: 'Not found' });
            }
            
            console.log(`NPC ${npcId} deleted by ${req.user?.username} (role: ${req.user?.role})`);
            res.status(204).send();
        } catch (err) {
            console.error('Delete NPC error:', err);
            res.status(500).json({ error: 'Failed to delete NPC' });
        }
    }
};