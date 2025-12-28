import "reflect-metadata";
import * as dotenv from "dotenv";
dotenv.config();
import { createApp } from "./app";
import { connectMongoDB, MainDataSource } from "./data-source";
import { seedAll } from "./seed/seedAll";
import logger from "./utils/logger";

logger.info("=== BACKEND STARTED ===");

export async function startServer() {
    try {
        // 1. Datenbanken initialisieren
        logger.info("Initializing Main Data Source...");
        await MainDataSource.initialize();
        logger.info("Main Data Source initialized!");

        // 2. MongoDB verbinden (warten bis verbunden)
        logger.info("Connecting to MongoDB for User data...");
        await connectMongoDB();
        logger.info("MongoDB for User data connected!");

        logger.info("Running seeds...");
        await seedAll(); // <-- HIER aufrufen
        logger.info("✅ Seeding completed");

        // 3. Server starten
        const app = createApp();
        const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        app.listen(PORT, () => {
            logger.info(`🚀 Server running on http://localhost:${PORT}`);
            logger.info(`📚 User API available at http://localhost:${PORT}/api/users`);
            logger.info(`📖 NPC API available at http://localhost:${PORT}/api/npcs/`);
            logger.info(`🔍 DebugSetting UserData available at http://localhost:${PORT}/api/users/all`);
            logger.info(`💓 Health check at http://localhost:${PORT}/health`);
            logger.info(`🚀 Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        logger.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();