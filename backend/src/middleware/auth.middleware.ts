import { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";
import { UserRole } from "../entity/user_entities/User";

const JWT_SECRET = process.env.JWT_SECRET || "dein-geheimer-schlüssel";

interface JwtPayload {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

export const authMiddleware = {
  // Token verifizieren
  verifyToken(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      
      if (!token) {
        return res.status(401).json({ error: "Kein Token vorhanden" });
      }

      // Token verifizieren
      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      
      // User-Info zum Request hinzufügen
      // @ts-ignore
      req.user = decoded;
      
      next();
    } catch (err) {
      return res.status(401).json({ error: "Ungültiges Token" });
    }
  },

  // Nur für Admins
  isAdmin(req: Request, res: Response, next: NextFunction) {
    // @ts-ignore
    if (req.user?.role !== UserRole.ADMIN) {
      return res.status(403).json({ error: "Admin-Rechte erforderlich" });
    }
    next();
  },

  // Nur für Moderatoren und Admins
  isModerator(req: Request, res: Response, next: NextFunction) {
    // @ts-ignore
    const role = req.user?.role;
    if (role !== UserRole.MODERATOR && role !== UserRole.ADMIN) {
      return res.status(403).json({ error: "Moderator-Rechte erforderlich" });
    }
    next();
  }
};