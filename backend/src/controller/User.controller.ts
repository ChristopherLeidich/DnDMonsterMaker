import { Request, Response } from 'express';
import { User, UserRole } from '../entity/user_entities/User';
import { userService } from '../services/userService';
import jwt from 'jsonwebtoken';
import logger from '../utils/logger';

const JWT_SECRET = process.env['JWT_SECRET'] || 'your-secret-key';

export const userController = {
  async create(req: Request, res: Response) {
    try {
      const { username, email, password, profile } = req.body;

      // ✅ Nutze userService zum Hashen
      const hashedPassword = await userService.hashPassword(password);

      const user = new User({
        username, email, password: hashedPassword, profile: {
          gender: profile?.gender,
          bio: profile?.bio,
          avatarUrl: profile?.avatarUrl
        }
      });
      await user.save();

      const out = user.toObject();
      if (out?.password) {
        delete (out as any).password;
      }
      return res.status(201).json(out);
    } catch (err) {
      logger.error("Create user error:", err);
      return res.status(400).json({ error: 'Could not create user' });
    }
  },

  async list(req: Request, res: Response) {
    try {
      const users = await User.find().select('-password');
      return res.json(users);
    } catch (err) {
      console.error("userController.list error:", err);
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await User.findById(id).select('-password');

      if (!user) return res.status(404).json({ error: 'Not found' });

      return res.json(user);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch user' });
    }
  },

  async me(req: Request, res: Response) {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: 'No token provided' });
      }
      const token = authHeader.split(' ')[1];
      const decoded: any = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json(user);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch user' });
    }
  },

  async getProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await User.findById(id).select('-password');

      if (!user) return res.status(404).json({ error: 'Not found' });

      return res.json(user.profile);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch profile' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await User.findById(id);
      if (!user) return res.status(404).json({ error: 'Not found' });

      const { username, email, password, profile } = req.body;

      if (username) user.username = username;
      if (email) user.email = email;
      if (password) {
        // ✅ Hash neues Passwort
        user.password = await userService.hashPassword(password);
      }

      await user.save();

      const out = user.toObject();
      if (out?.password) {
        delete (out as any).password;
      }

      return res.json(out);
    } catch (err) {
      logger.error("Update user error:", err);
      return res.status(400).json({ error: 'Could not update user' });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await User.findById(id);
      if (!user) return res.status(404).json({ error: 'Not found' });

      const { profile } = req.body;

      if (!user.profile) {
        user.profile = {};
      }

      if (profile?.bio) user.profile.bio = profile.bio;
      if (profile?.gender) user.profile.gender = profile.gender;
      if (profile?.avatarUrl) user.profile.avatarUrl = profile.avatarUrl;

      await user.save();

      const out = user.toObject();
      if (out?.password) {
        delete (out as any).password;
      }
      return res.json(out);
    } catch (err) {
      return res.status(400).json({ error: 'Could not update profile' });
    }
  },

  async updateRole(req: Request, res: Response) {
    const { id } = req.params;
    const { role } = req.body;

    if (!Object.values(UserRole).includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, select: '-password' }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  },

  async remove(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await User.findByIdAndDelete(id);
      if (!user) return res.status(404).json({ error: 'Not found' });
      return res.status(204).send();
    } catch (err) {
      return res.status(400).json({ error: 'Could not delete user' });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Username und Password erforderlich" });
      }

      const user = await User.findOne({ username });

      if (!user) {
        return res.status(401).json({ error: "Benutzer nicht gefunden" });
      }

      // ✅ Nutze userService zum Vergleichen
      const isPasswordValid = await userService.comparePassword(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ error: "Ungültiges Passwort" });
      }

      const token = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      return res.json({
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      logger.error("Login error:", err);
      return res.status(500).json({ error: "Login fehlgeschlagen" });
    }
  }
};