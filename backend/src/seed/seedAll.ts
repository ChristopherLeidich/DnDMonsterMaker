import { User, UserRole } from "../entity/user_entities/User";
import { faker } from "@faker-js/faker";
import { userService } from "../services/userService";
import { seedNPCs } from "./seedNPCs";
import logger from "../utils/logger";

export async function seedAll() {
  try {
    const testUserExists = await User.findOne({ email: "test@example.local" });
    if (!testUserExists) {
      // ✅ Nutze userService
      const hashedPassword = await userService.hashPassword("12345");
      
      const testUser = new User({
        username: "TomTest",
        email: "test@example.local",
        password: hashedPassword,
        role: UserRole.ADMIN,
        profile: {
          bio: faker.person.bio(),
          gender: faker.person.sexType(),
          avatarUrl: faker.image.avatar()
        },
        lists: [
            { name: faker.music.genre(), npcIds: [] },
            { name: faker.finance.transactionType(), npcIds: [] }
        ]
      });
      await testUser.save();
      logger.info("✅ Test user created");
    } else {
      logger.info("ℹ️ Test user already exists");
    }
    await seedNPCs(faker);
  } catch (err) {
    logger.error("Seeding error:", err);
  }
}
