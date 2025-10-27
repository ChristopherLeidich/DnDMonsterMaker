import express from "express";
import cors from "cors";
import helmet from "helmet";
import { userRoutes } from "./router/User.routes";

export function createApp() {
    const app = express();

    app.use(cors({
        origin: process.env.FRONTEND_URL || 'http://localhost:4200'
    }));
    app.use(helmet());
    app.use(express.json());

    app.use("/api/users", userRoutes);

    app.get("/health", (_req, res) => {
        res.json({ status: "ok", timestamp: new Date().toISOString() });
    });

    return app;
}