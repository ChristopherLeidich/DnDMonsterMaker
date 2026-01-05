import { Response } from 'express';
import { MainDataSource } from '../data-source';
import { NPC } from '../entity/main_entities/NPC';
import { NPC_Traits } from '../entity/main_entities/NPC_Traits';
import { NPC_Actions } from '../entity/main_entities/NPC_Actions';
import { NPC_Legendary_Actions } from '../entity/main_entities/NPC_Legendary';
import { AuthRequest } from '../middleware/auth.middleware';
import logger from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET;

logger.info('==========================================');
logger.info('NPC CONTROLLER LOADED - VERSION 2.0');
logger.info('==========================================');

export const npcController = 
{
    async create(req: any, res: Response) 
    {
        try 
        {
            const npcRepository = MainDataSource.getRepository(NPC);
            
            const isPublic = req.body.public !== undefined ? req.body.public : true;
            
            const npc = await npcRepository.save
            (
                {
                    ...req.body,
                    createdByUserId: req.user?.id || null,
                    public: isPublic
                }
            );
            
            logger.info('💾 SAVED NPC:', npc);
            logger.info('Legendary Actions in saved NPC:', npc.legendaryActions);

            logger.info(`NPC created by ${req.user?.username || 'Anonymous'}`);
            res.status(201).json(npc);
        } 
        catch (err) 
        {
            logger.error('Create NPC error:', err);
            res.status(400).json({ error: 'Could not create NPC' });
        }
    },

    async list(req: AuthRequest, res: Response) 
    {
        try 
        {
            let query = MainDataSource.getRepository(NPC).createQueryBuilder('npc');
            
            if (req.user?.id) 
            {
                const userId = req.user.id.toString();
                
                if (['admin', 'moderator'].includes(req.user?.role || '')) 
                {
                    query = query.orderBy('npc.name', 'ASC');
                } 
                else 
                {
                    query = query.where(
                        '(npc.public = true OR npc.createdByUserId = :userId)',
                        { userId: userId }
                    ).orderBy('npc.name', 'ASC');
                }
            } 
            else 
            {
                query = query.where('npc.public = true')
                    .orderBy('npc.name', 'ASC');
            }
            
            const npcs = await query.getMany();
            res.json(npcs);
        } 
        catch (err) 
        {
            logger.error('List NPCs error:', err);
            res.status(500).json({ error: 'Failed to fetch NPCs' });
        }
    },

    async getById(req: AuthRequest, res: Response) 
    {
        try 
        {
            const npc = await MainDataSource.getRepository(NPC).findOne
            (
                {
                    where: { id: req.params.id },
                    relations: ['traits', 'actions', 'legendaryActions', 'attributes', 'speed', 'skills', 'senses']
                }
            );
            
            if (!npc) return res.status(404).json({ error: 'Not found' });
            
            const userId = req.user?.id?.toString();
            const isOwner = npc.createdByUserId === userId;
            const isAdmin = ['admin', 'moderator'].includes(req.user?.role || '');
            
            if (!npc.public && !isOwner && !isAdmin) 
            {
                return res.status(403).json({ error: 'Not authorized to view this NPC' });
            }
            
            res.json(npc);
        } 
        catch (err) 
        {
            logger.error('Get NPC error:', err);
            res.status(500).json({ error: 'Failed to fetch NPC' });
        }
    },

    async update(req: AuthRequest, res: Response) 
    {
        logger.info('========================================');
        logger.info('UPDATE METHOD CALLED - VERSION 4.0 - FIXED');
        logger.info('========================================');
        
        try 
        {
            const npcRepository = MainDataSource.getRepository(NPC);
            const traitsRepository = MainDataSource.getRepository(NPC_Traits);
            const actionsRepository = MainDataSource.getRepository(NPC_Actions);
            const legendaryActionsRepository = MainDataSource.getRepository(NPC_Legendary_Actions);
            
            const npcId = req.params.id;
            
            let npc = await npcRepository.findOne
            (
                {
                    where: { id: npcId },
                    relations: ['attributes', 'speed', 'skills']
                }
            );
            
            if (!npc) return res.status(404).json({ error: 'Not found' });
            
            const userId = req.user?.id?.toString();
            const isOwner = npc.createdByUserId === userId;
            const isAdmin = ['admin', 'moderator'].includes(req.user?.role || '');
            
            if (!isOwner && !isAdmin) 
            {
                return res.status(403).json({ error: 'Not authorized to update this NPC' });
            }
            
            await traitsRepository.delete({ npc: { id: npcId } });
            logger.info('✅ Traits deleted');
            
            await actionsRepository.delete({ npc: { id: npcId } });
            logger.info('✅ Actions deleted');
            
            await legendaryActionsRepository.delete({ npc: { id: npcId } });
            logger.info('✅ Legendary Actions deleted');
            
            logger.info('🔥 Starting to save new relations...');
            
            const traitsData = req.body.traits || [];
            const actionsData = req.body.actions || [];
            const legendaryActionsData = req.body.legendaryActions || [];
            
            logger.info('Traits to save:', traitsData.length);
            logger.info('Actions to save:', actionsData.length);
            logger.info('Legendary Actions to save:', legendaryActionsData.length);
            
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
            npc.public = req.body.public !== undefined ? req.body.public : npc.public;
            
            npc.traits = [];
            npc.actions = [];
            npc.legendaryActions = [];
            
            await npcRepository.save(npc);
            logger.info('✅ NPC base data saved (with empty relations)');
            
            for (const trait of traitsData) 
            {
                await traitsRepository.save
                (
                    {
                        traitTitle: trait.traitTitle,
                        traitDescription: trait.traitDescription,
                        npc: npc
                    }
                );
            }
            logger.info('✅ Traits saved');
            
            for (const action of actionsData) 
            {
                await actionsRepository.save
                (
                    {
                        actionName: action.actionName,
                        actionDescription: action.actionDescription,
                        actionType: action.actionType,
                        attackType: action.attackType,
                        attackBonus: action.attackBonus,
                        damageDice: action.damageDice,
                        damageType: action.damageType,
                        npc: npc
                    }
                );
            }
            logger.info('✅ Actions saved');
            
            for (const legendaryAction of legendaryActionsData) 
            {
                await legendaryActionsRepository.save
                (
                    {
                        actionName: legendaryAction.actionName,
                        actionDescription: legendaryAction.actionDescription,
                        cost: legendaryAction.cost,
                        npc: npc
                    }
                );
            }
            logger.info('✅ Legendary Actions saved');
            
            const updatedNPC = await npcRepository.findOne
            (
                {
                    where: { id: npcId },
                    relations: ['traits', 'actions', 'legendaryActions', 'attributes', 'speed', 'skills', 'senses']
                }
            );
            
            logger.info(`NPC ${npcId} updated by ${req.user?.username}`);
            res.json(updatedNPC);
        } 
        catch (err) 
        {
            logger.error('Update NPC error:', err);
            res.status(500).json({ error: 'Failed to update NPC' });
        }
    },

    async delete(req: AuthRequest, res: Response) 
    {
        try 
        {
            const npcRepository = MainDataSource.getRepository(NPC);
            const traitsRepository = MainDataSource.getRepository(NPC_Traits);
            const actionsRepository = MainDataSource.getRepository(NPC_Actions);
            
            const npcId = req.params.id;
            
            const npc = await npcRepository.findOne({ where: { id: npcId } });
            if (!npc) 
            {
                return res.status(404).json({ error: 'NPC not found' });
            }

            const userId = req.user?.id?.toString();
            const isOwner = npc.createdByUserId === userId;
            const isAdmin = ['admin', 'moderator'].includes(req.user?.role || '');

            if (!isOwner && !isAdmin) 
            {
                logger.error(`Unauthorized delete attempt by ${req.user?.username} for NPC ${npcId}`);
                return res.status(403).json({ error: 'Not authorized to delete this NPC' });
            }

            await traitsRepository.delete({ npc: { id: npcId } });
            
            await actionsRepository.delete({ npc: { id: npcId } });
            
            const deleteResult = await npcRepository.delete(npcId);
            
            if (deleteResult.affected === 0) 
            {
                return res.status(404).json({ error: 'Not found' });
            }

            const legendaryActionsRepository = MainDataSource.getRepository(NPC_Legendary_Actions);
            await legendaryActionsRepository.delete({ npc: { id: npcId } });
            
            logger.info(`NPC ${npcId} deleted by ${req.user?.username} (role: ${req.user?.role})`);
            res.status(204).send();
        } 
        catch (err) 
        {
            logger.error('Delete NPC error:', err);
            res.status(500).json({ error: 'Failed to delete NPC' });
        }
    }
};