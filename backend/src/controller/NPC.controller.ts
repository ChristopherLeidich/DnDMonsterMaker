import { Request, Response } from 'express';
import { MainDataSource } from '../data-source';
import { NPC } from '../entity/main_entities/NPC';


export const npcController = {
    async create(req: Request, res: Response) {
        try {
        const npc = await MainDataSource.getRepository(NPC).save(req.body);
        res.status(201).json(npc);
        } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Could not create NPC' });
        }
    },

    async list(req: Request, res: Response) {
        try {
        const npcs = await MainDataSource.getRepository(NPC).find();
        res.json(npcs);
        } catch (err) {
        res.status(500).json({ error: 'Failed to fetch NPCs' });
        }
    },

    async getById(req: Request, res: Response) {
        try {
        const npc = await MainDataSource.getRepository(NPC).findOneBy({ id: req.params.id });
            if (!npc) return res.status(404).json({ error: 'Not found' });
        res.json(npc);
        } catch (err) {
        res.status(500).json({ error: 'Failed to fetch NPC' });
        }
    },
  
    async update(req: Request, res: Response) {
        try {
        const npcRepository = MainDataSource.getRepository(NPC);
        let npc = await npcRepository.findOneBy({ id: req.params.id });
        if (!npc) return res.status(404).json({ error: 'Not found' });
            npcRepository.merge(npc, req.body);
            const updatedNPC = await npcRepository.save(npc);
            res.json(updatedNPC);
        } catch (err) {
        res.status(500).json({ error: 'Failed to update NPC' });
        }
    },

    async delete(req: Request, res: Response) {
        try {
        const npcRepository = MainDataSource.getRepository(NPC);
        const deleteResult = await npcRepository.delete(req.params.id);
        if (deleteResult.affected === 0) {
            return res.status(404).json({ error: 'Not found' });
        }
        res.status(204).send();
        } catch (err) {
        res.status(500).json({ error: 'Failed to delete NPC' });
        }
    }
};