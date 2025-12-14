import * as dotenv from "dotenv";
dotenv.config();
import { createApp } from "./app";
import { connectMongoDB, MainDataSource } from "./data-source";
import { seedAll } from "./seed/seedAll";

export async function startServer() {
    try {
        // 1. Datenbanken initialisieren
        console.info("Initializing Main Data Source...");
        await MainDataSource.initialize();
        console.info("Main Data Source initialized!");

        // 2. MongoDB verbinden (warten bis verbunden)
        console.info("Connecting to MongoDB for User data...");
        await connectMongoDB();
        console.info("MongoDB for User data connected!");

        console.info("Running seeds...");
        await seedAll(); // <-- HIER aufrufen
        console.info("✅ Seeding completed");

        // 3. Server starten
        const app = createApp();
        const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        app.listen(PORT, () => {
            console.info(`🚀 Server running on http://localhost:${PORT}`);
            console.info(`📚 User API available at http://localhost:${PORT}/api/users`);
            console.info(`📖 NPC API available at http://localhost:${PORT}/api/npcs/`);
            console.info(`🔍 DebugSetting UserData available at http://localhost:${PORT}/api/users/all`);
            console.info(`💓 Health check at http://localhost:${PORT}/health`);
            console.info(`🚀 Server running on http://localhost:${PORT}`);
            console.info('=== TEST123 - VOLUME MOUNTING WORKS ===');
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();