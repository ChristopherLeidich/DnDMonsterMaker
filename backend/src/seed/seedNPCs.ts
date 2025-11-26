import { NPC, NPCType, Alignment, Size, DamageType, Condition, DiceValues } from "../entity/main_entities/NPC";
import { NPCAttributes } from "../entity/main_entities/NPC_Attributes";
import { MovementType, NPC_Speed } from "../entity/main_entities/NPC_Speed";
import { Attributes, NPC_Skills, ProficiencieLevel } from "../entity/main_entities/NPC_Skills";
import { MainDataSource } from "../data-source";
import { Faker } from "@faker-js/faker/.";
import { NPC_Senses, Senses, units } from "../entity/main_entities/NPC_Senses";
import { NPC_Traits } from "../entity/main_entities/NPC_Traits";
import { MagicSchool, NPC_Spells, SpellComponent, SpellLevel } from "../entity/main_entities/NPC_Spells";
import { logger } from "../middleware/logger";

enum ArmorNotes {
  NATURAL_ARMOR = "Natural Armor",
  LIGHT_ARMOR = "Light Armor",
  MEDIUM_ARMOR = "Medium Armor",
  HEAVY_ARMOR = "Heavy Armor",
  BARK_SKIN = "Bark Skin",
  DRAGON_SCALE = "Dragon Scale",
  MAGE_ARMOR = "Mage Armor"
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
      logger.info(`ℹ️ NPC ${existingNPC.name} already exists`);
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
        npc.passivePerception = faker.number.int({ min: 10, max: 20 });
        npc.passiveInvestigation = faker.number.int({ min: 10, max: 20 });
        npc.passiveInsight = faker.number.int({ min: 10, max: 20 });
        npc.proficiencyBonus = faker.number.int({ min: 1, max: 6 });
        npc.isSpellcaster = faker.datatype.boolean();
        npc.SpellcasterLevel = faker.number.int({ min: 1, max: 20 });
        npc.SpellcastingAbility = getRandomEnumValue(Attributes);
        npc.SpellSaveDC = faker.number.int({ min: 10, max: 20 });
        npc.SpellAttackBonus = faker.number.int({ min: 1, max: 10 });
        npc.hasLegendaryActions = faker.datatype.boolean();
        npc.LegendaryDescription = `Can take ${faker.number.int({ min: 1, max: 6 })} Legendary Actions, choosing from the options below. Only one legendary action can be used at a time, and only at the end of another creature's turn. Spent legendary actions are regained at the start of each turn.`;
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
    
    npc.senses = [];
      const sense1 = new NPC_Senses();
          sense1.type = Senses.DARKVISION;
          sense1.range = 60;
          sense1.unit = units.FT;
        npc.senses.push(sense1);
      
      const sense2 = new NPC_Senses();
          sense2.type = Senses.TREMORSENSE;
          sense2.range = 30;
          sense2.unit = units.FT;
        npc.senses.push(sense2);
        
      const sense3 = new NPC_Senses();
          sense3.type = "Keen Smell";
          sense3.range = 0;
          sense3.unit = units.FT;
        npc.senses.push(sense3);

    npc.traits = [];
      const trait1 = new NPC_Traits();
        trait1.traitTitle = faker.lorem.words(3);
        trait1.traitDescription = faker.lorem.words(15);
      npc.traits.push(trait1);

    npc.spells = [];
      const spell1 = new NPC_Spells();
        spell1.spellName = faker.lorem.words(2);
        spell1.spellDescription = faker.lorem.sentences(2);
        spell1.canbeUpcasted = faker.datatype.boolean();
        spell1.spellUpcasting = faker.lorem.sentence();
        spell1.damageDice = faker.number.int({ min: 1, max: 10 }) + faker.helpers.arrayElement(Object.values(DiceValues));
        spell1.damageType = getRandomEnumValue(DamageType);
        spell1.spellLevel = getRandomEnumValue(SpellLevel);
        spell1.spellRange = "60 feet";
        spell1.spellDuration = "Instantaneous";
        spell1.spellCastingTime = "1 Action";
        spell1.spellComponents = [SpellComponent.VERBAL, SpellComponent.SOMATIC, SpellComponent.MATERIAL + " (" + faker.food.ingredient() + ")"];
        spell1.spellType = getRandomEnumValue(MagicSchool);
        spell1.spellSaveDC = faker.number.int({ min: 10, max: 20 });
        spell1.spellAttackBonus = faker.number.int({ min: 1, max: 10 });
      npc.spells.push(spell1);

    await npcRepository.save(npc);
    logger.info(`✅ NPC ${npc.name} created`);
  } catch (err) {
    logger.error("Seeding NPCs error:", err);
  }
}