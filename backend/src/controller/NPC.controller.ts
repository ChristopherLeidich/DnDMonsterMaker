import { Response } from 'express';
import { MainDataSource } from '../data-source';
import { NPC } from '../entity/main_entities/NPC';
import { NPC_Traits } from '../entity/main_entities/NPC_Traits';
import { NPC_Actions } from '../entity/main_entities/NPC_Actions';
import { NPC_Legendary_Actions } from '../entity/main_entities/NPC_Legendary';
import { AuthRequest } from '../middleware/auth.middleware';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'your_jwt_secret'; // Holen Sie sich das Secret aus Ihrer Konfiguration

console.log('==========================================');
console.log('NPC CONTROLLER LOADED - VERSION 2.0');
console.log('==========================================');


export const npcController = {
    async create(req: any, res: Response) {
        try {
            const npcRepository = MainDataSource.getRepository(NPC);
            
            // ✅ createdByUserId ist optional (null wenn nicht eingeloggt)
            const npc = await npcRepository.save({
                ...req.body,
                createdByUserId: req.user?.id || null
            });
            
console.log('💾 SAVED NPC:', npc);
console.log('Legendary Actions in saved NPC:', npc.legendaryActions);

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
                relations: ['traits', 'actions', 'legendaryActions', 'attributes', 'speed', 'skills', 'senses']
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

    async update(req: AuthRequest, res: Response) 
    {
        console.log('========================================');
        console.log('UPDATE METHOD CALLED - VERSION 4.0 - FIXED');
        console.log('========================================');
        
        try 
        {
            const npcRepository = MainDataSource.getRepository(NPC);
            const traitsRepository = MainDataSource.getRepository(NPC_Traits);
            const actionsRepository = MainDataSource.getRepository(NPC_Actions);
            const legendaryActionsRepository = MainDataSource.getRepository(NPC_Legendary_Actions);
            
            const npcId = req.params.id;
            
            let npc = await npcRepository.findOne({
                where: { id: npcId },
                relations: ['attributes', 'speed', 'skills']
            });
            
            if (!npc) return res.status(404).json({ error: 'Not found' });
            
            if (npc.createdByUserId !== req.user?.id && !['admin', 'moderator'].includes(req.user?.role || '')) 
            {
                return res.status(403).json({ error: 'Not authorized to update this NPC' });
            }
            
            // WICHTIG: Zuerst die alten Relations löschen
            await traitsRepository.delete({ npc: { id: npcId } });
            console.log('✅ Traits deleted');
            
            await actionsRepository.delete({ npc: { id: npcId } });
            console.log('✅ Actions deleted');
            
            await legendaryActionsRepository.delete({ npc: { id: npcId } });
            console.log('✅ Legendary Actions deleted');
            
            console.log('🔥 Starting to save new relations...');
            
            const traitsData = req.body.traits || [];
            const actionsData = req.body.actions || [];
            const legendaryActionsData = req.body.legendaryActions || [];
            
            console.log('Traits to save:', traitsData.length);
            console.log('Actions to save:', actionsData.length);
            console.log('Legendary Actions to save:', legendaryActionsData.length);
            
            // Basis-Daten des NPCs aktualisieren
            npc.name = req.body.name;
            npc.species = req.body.species;
            npc.creatureType = req.body.creatureType;
            npc.alignment = req.body.alignment;
            npc.size = req.body.size;
            npc.challengeRating = req.body.challengeRating;
            npc.experiencePoints = req.body.experiencePoints;
            npc.armorClass = req.body.armorClass;
            npc.armorClassNote = req.body.armorClassNote;
            npc.hitPoints = req.body.hitPoints;
            npc.hitpointDice = req.body.hitpointDice;
            npc.proficiencyBonus = req.body.proficiencyBonus;
            npc.passivePerception = req.body.passivePerception;
            npc.passiveInvestigation = req.body.passiveInvestigation;
            npc.passiveInsight = req.body.passiveInsight;
            npc.DamageResistances = req.body.DamageResistances;
            npc.DamageImmunities = req.body.DamageImmunities;
            npc.DamageVulnerabilities = req.body.DamageVulnerabilities;
            npc.ConditionImmunities = req.body.ConditionImmunities;
            npc.isSpellcaster = req.body.isSpellcaster;
            npc.hasLegendaryActions = req.body.hasLegendaryActions;
            npc.LegendaryCount = req.body.LegendaryCount;
            
            // ⭐ HIER IST DER FIX ⭐
            // Die gecachten Relations müssen geleert werden, bevor wir den NPC speichern
            // Sonst speichert TypeORM die alten Relations wieder mit (wegen cascade: true)
            npc.traits = [];
            npc.actions = [];
            npc.legendaryActions = [];
            
            await npcRepository.save(npc);
            console.log('✅ NPC base data saved (with empty relations)');
            
            // Jetzt die neuen Relations einzeln speichern
            for (const trait of traitsData) 
            {
                await traitsRepository.save({
                    traitTitle: trait.traitTitle,
                    traitDescription: trait.traitDescription,
                    npc: npc
                });
            }
            console.log('✅ Traits saved');
            
            for (const action of actionsData) 
            {
                await actionsRepository.save({
                    actionName: action.actionName,
                    actionDescription: action.actionDescription,
                    actionType: action.actionType,
                    attackType: action.attackType,
                    attackBonus: action.attackBonus,
                    damageDice: action.damageDice,
                    damageType: action.damageType,
                    npc: npc
                });
            }
            console.log('✅ Actions saved');
            
            for (const legendaryAction of legendaryActionsData) 
            {
                await legendaryActionsRepository.save({
                    actionName: legendaryAction.actionName,
                    actionDescription: legendaryAction.actionDescription,
                    cost: legendaryAction.cost,
                    npc: npc
                });
            }
            console.log('✅ Legendary Actions saved');
            
            // Jetzt den kompletten NPC mit allen neuen Relations laden
            const updatedNPC = await npcRepository.findOne({
                where: { id: npcId },
                relations: ['traits', 'actions', 'legendaryActions', 'attributes', 'speed', 'skills', 'senses']
            });
            
            console.log(`NPC ${npcId} updated by ${req.user?.username}`);
            res.json(updatedNPC);
        } 
        catch (err) 
        {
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

            const legendaryActionsRepository = MainDataSource.getRepository(NPC_Legendary_Actions);
            await legendaryActionsRepository.delete({ npc: { id: npcId } });
            
            console.log(`NPC ${npcId} deleted by ${req.user?.username} (role: ${req.user?.role})`);
            res.status(204).send();
        } catch (err) {
            console.error('Delete NPC error:', err);
            res.status(500).json({ error: 'Failed to delete NPC' });
        }
    }
};