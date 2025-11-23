import { NPC, NPCType, Alignment, Size, DamageType, Condition } from "../entity/main_entities/NPC";
import { NPCAttributes } from "../entity/main_entities/NPC_Attributes";
import { MovementType, NPC_Speed } from "../entity/main_entities/NPC_Speed";
import { Attributes, NPC_Skills, ProficiencieLevel } from "../entity/main_entities/NPC_Skills";
import { MainDataSource } from "../data-source";
import { Faker } from "@faker-js/faker/.";
import { NPC_Senses, units } from "../entity/main_entities/NPC_Senses";
import { get } from "http";

enum ArmorNotes {
  NATURAL_ARMOR = "Natural Armor",
  LIGHT_ARMOR = "Light Armor",
  MEDIUM_ARMOR = "Medium Armor",
  HEAVY_ARMOR = "Heavy Armor",
  BARK_SKIN = "Bark Skin",
  DRAGON_SCALE = "Dragon Scale"
}

enum DiceValues {
    D4 = "d4",
    D6 = "d6",
    D8 = "d8",
    D10 = "d10",
    D12 = "d12",
    D20 = "d20",
    D100 = "d100"
}

export function getRandomEnumValue<T>(enumObj: T): T[keyof T] {
  const values = Object.values(enumObj);
  return values[Math.floor(Math.random() * values.length)];
}

export async function seedNPCs(faker: Faker) {
  try {
    const npcRepository = MainDataSource.getRepository(NPC);
    const existingNPC = await npcRepository.findOne({ where: {} });
    if (existingNPC) {
      console.log(`ℹ️ NPC ${existingNPC.name} already exists`);
      return;
    }
    const npc = new NPC();
        npc.name = faker.person.firstName();
        npc.species = faker.animal.type();
        npc.creatureType = getRandomEnumValue(NPCType);
        npc.challengeRating = faker.number.int({ min: 1, max: 30 }).toString();
        npc.experiencePoints = faker.number.int({ min: 200, max: 155000 });
        npc.alignment = getRandomEnumValue(Alignment);
        npc.size = getRandomEnumValue(Size);
        npc.armorClass = faker.number.int({ min: 10, max: 30 });
        npc.armorClassNote = getRandomEnumValue(ArmorNotes);
        npc.hitPoints = faker.number.int({ min: 20, max: 300 });
        npc.hitpointDice = faker.number.int({ min: 4, max: 20 }) + faker.helpers.arrayElement(Object.values(DiceValues));
        npc.DamageResistances = [getRandomEnumValue(DamageType)];
        npc.DamageImmunities = [getRandomEnumValue(DamageType)];
        npc.DamageVulnerabilities = [getRandomEnumValue(DamageType)];
        npc.ConditionImmunities = [getRandomEnumValue(Condition), getRandomEnumValue(Condition)];
        npc.createdByUserId = "00000000-0000-0000-0000-000000000000";

    npc.attributes = new NPCAttributes();
        npc.attributes.strength = 14;
        npc.attributes.strength_modifier = 2;
        npc.attributes.strength_save = 4;
        
        npc.attributes.dexterity = 12;
        npc.attributes.dexterity_modifier = 1;
        npc.attributes.dexterity_save = 3;

        npc.attributes.constitution = 14;
        npc.attributes.constitution_modifier = 2;
        npc.attributes.constitution_save = 4;

        npc.attributes.intelligence = 2;
        npc.attributes.intelligence_modifier = -4;
        npc.attributes.intelligence_save = -2;

        npc.attributes.wisdom = 10;
        npc.attributes.wisdom_modifier = 0;
        npc.attributes.wisdom_save = 2;

        npc.attributes.charisma = 6;
        npc.attributes.charisma_modifier = -2;
        npc.attributes.charisma_save = -4;

    npc.speed = new NPC_Speed();
        npc.speed.units = units.FT;
        npc.speed.walk = 30;
        npc.speed.walkType = MovementType.WALK;
        npc.speed.climb = 20;
        npc.speed.climbType = MovementType.CLIMB;

    npc.skills = new NPC_Skills();
        npc.skills.athletics = 4;
        npc.skills.athleticsAttribute = Attributes.STRENGTH;
        npc.skills.athleticsProficiencie = ProficiencieLevel.PROFICIENT;

        npc.skills.acrobatics = 1;
        npc.skills.acrobaticsAttribute = Attributes.DEXTERITY;
        npc.skills.acrobaticsProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.sleightOfHand = 1;
        npc.skills.sleightOfHandAttribute = Attributes.DEXTERITY;
        npc.skills.sleightOfHandProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.arcana = -4;
        npc.skills.arcanaAttribute = Attributes.INTELLIGENCE;
        npc.skills.arcanaProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.history = -4;
        npc.skills.historyAttribute = Attributes.INTELLIGENCE;
        npc.skills.historyProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.investigation = -4;
        npc.skills.investigationAttribute = Attributes.INTELLIGENCE;
        npc.skills.investigationProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.nature = -4;
        npc.skills.natureAttribute = Attributes.INTELLIGENCE;
        npc.skills.natureProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.nature = -4;
        npc.skills.natureAttribute = Attributes.INTELLIGENCE;
        npc.skills.natureProficiencie = ProficiencieLevel.UNTRAINED;

        npc.skills.perception = 2;
        npc.skills.perceptionAttribute = Attributes.WISDOM;
        npc.skills.perceptionProficiencie = ProficiencieLevel.UNTRAINED;
    npc.senses = []; // Add senses as needed
    await npcRepository.save(npc);
    console.log(`✅ NPC ${npc.name} created`);
  } catch (err) {
    console.error("Seeding NPCs error:", err);
  }
}