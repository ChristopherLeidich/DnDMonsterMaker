import * as dotenv from "dotenv";
dotenv.config();
import { createApp } from "./app";
import { connectMongoDB, MainDataSource } from "./data-source";
import { seedAll } from "./seed/seedAll";

export async function startServer() {
    try {
        // 1. Datenbanken initialisieren
        console.log("Initializing Main Data Source...");
        await MainDataSource.initialize();
        console.log("Main Data Source initialized!");

        // 2. MongoDB verbinden (warten bis verbunden)
        console.log("Connecting to MongoDB for User data...");
        await connectMongoDB();
        console.log("MongoDB for User data connected!");

        console.log("Running seeds...");
        await seedAll(); // <-- HIER aufrufen
        console.log("✅ Seeding completed");

        // 3. Server starten
        const app = createApp();
        const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📚 User API available at http://localhost:${PORT}/api/users`);
            console.log(`📖 NPC API available at http://localhost:${PORT}/api/npcs/`);
            console.log(`🔍 DebugSetting UserData available at http://localhost:${PORT}/api/users/all`);
            console.log(`💓 Health check at http://localhost:${PORT}/health`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();