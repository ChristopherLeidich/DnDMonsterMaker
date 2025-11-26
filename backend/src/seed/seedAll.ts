import { User, UserRole } from "../entity/user_entities/User";
import { faker } from "@faker-js/faker";
import { seedNPCs } from "./seedNPCs";
import { logger } from "../middleware/logger";

export async function seedAll() {
  try {
    // Einzelnen Test-User hinzufügen (nur wenn noch nicht vorhanden)
    const testUserExists = await User.findOne({ email: "test@example.local" });
    if (!testUserExists) {
      const testUser = new User({
        username: "TomTest",
        email: "test@example.local",
        password: "12345",
        role: UserRole.ADMIN,
        profile: {
          bio: faker.person.bio(),
          gender: faker.person.sexType(),
          avatarUrl: faker.image.avatar()
        },
        lists: [
            { name: faker.music.genre(), items: [] },
            { name: faker.finance.transactionType(), items: [] }
        ]
      });
      await testUser.save();
      logger.info("✅ Test user created");
      logger.info(`New User: ${testUser}`);
    } else {
      logger.info("ℹ️ Test user already exists");
    }
    await seedNPCs(faker);
  } catch (err) {
    logger.error("Seeding error:", err);
  }
}
