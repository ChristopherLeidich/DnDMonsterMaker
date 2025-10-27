import { Request, Response } from 'express';
import { User } from '../entity/user_entities/User';

export const userController = {
  async create(req: Request, res: Response) {
    try {
      const { username, email, password } = req.body;
      const user = new User({ username, email, password });
      await user.save(); // pre('save') hasht Passwort
      const out = user.toObject();
      delete out.password;
      res.status(201).json(out);
    } catch (err) {
      console.error(err);
      res.status(400).json({ error: 'Could not create user' });
    }
  },

  async list(req: Request, res: Response) {
    try {
      const users = await User.find().select('-password');
      res.json(users);
    } catch (err) {
      console.error("userController.list error:", err);
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.id).select('-password');

      if (!user) return res.status(404).json({ error: 'Not found' });

      res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
  },

  async getProfile(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.id).select('-password');

      if (!user) return res.status(404).json({ error: 'Not found' });

      res.json(user.profile);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch profile' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'Not found' });

      const { username, email, password } = req.body;

      if (username) user.username = username;
      if (email) user.email = email;
      if (password) user.password = password;

      await user.save();

      const out = user.toObject();
      delete out.password;

      res.json(out);
    } catch (err) {
      res.status(400).json({ error: 'Could not update user' });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'Not found' });
      const { profile } = req.body;

      if (profile.bio) user.profile.bio = profile.bio;
      if (profile.gender) user.profile.gender = profile.gender;
      if (profile.avatarUrl) user.profile.avatarUrl = profile.avatarUrl;

      await user.save();

      const out = user.toObject();
      delete out.password;
      res.json(out);
    } catch (err) {
      res.status(400).json({ error: 'Could not update profile' });
    }
  },

  async remove(req: Request, res: Response) {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      if (!user) return res.status(404).json({ error: 'Not found' });
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: 'Could not delete user' });
    }
  }
};