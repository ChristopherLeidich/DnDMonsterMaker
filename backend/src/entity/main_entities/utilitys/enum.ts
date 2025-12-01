export enum ActionTypes {
    BONUS_ACTION = "Bonus Action",
    REACTION = "Reaction",
    ACTION = "Action",
    FREE_ACTION = "Free Action"
}

export enum AttackTypes {
    MELEE_WEAPON_ATTACK = "Melee Weapon Attack",
    RANGED_WEAPON_ATTACK = "Ranged Weapon Attack",
    COMBAT_ACTION = "Combat Action",
}

export enum Senses {
    BLINDSIGHT = "Blindsight",
    DARKVISION = "Darkvision",
    TREMORSENSE = "Tremorsense",
    TRUESIGHT = "Truesight"
}

export enum units {
    FT = "ft",
    M = "m"
}

export enum Attributes {
    STRENGTH = "Strength",
    DEXTERITY = "Dexterity",
    CONSTITUTION = "Constitution",
    INTELLIGENCE = "Intelligence",
    WISDOM = "Wisdom",
    CHARISMA = "Charisma"
}

export enum ProficiencieLevel {
    UNTRAINED = "Untrained",
    HALF_PROFICIENT = "Half Proficient",
    PROFICIENT = "Proficient",
    EXPERT = "Expert"
}

export enum MovementType {
    WALK = "Walk",
    FLY = "Fly",
    SWIM = "Swim",
    BURROW = "Burrow",
    CLIMB = "Climb"
}

export enum SpellLevel {
    CANTRIP = "Cantrip",
    LEVEL_1 = "1st Level",
    LEVEL_2 = "2nd Level",
    LEVEL_3 = "3rd Level",
    LEVEL_4 = "4th Level",
    LEVEL_5 = "5th Level",
    LEVEL_6 = "6th Level",
    LEVEL_7 = "7th Level",
    LEVEL_8 = "8th Level",
    LEVEL_9 = "9th Level"
}

export enum MagicSchool {
    ABJURATION = "Abjuration",
    CONJURATION = "Conjuration",
    DIVINATION = "Divination",
    ENCHANTMENT = "Enchantment",
    EVOCATION = "Evocation",
    ILLUSION = "Illusion",
    NECROMANCY = "Necromancy",
    TRANSMUTATION = "Transmutation"
}

export enum SpellComponent {
    VERBAL = "Verbal",
    SOMATIC = "Somatic",
    MATERIAL = "Material"
}

export enum NPCType {
    HUMANOID = "Humanoid",
    BEAST = "Beast",
    UNDEAD = "Undead",
    DRAGON = "Dragon",
    ELEMENTAL = "Elemental",
    FIEND = "Fiend",
    CELESTIAL = "Celestial",
    CONSTRUCT = "Construct",
    MONSTROSITY = "Monstrosity",
    ABERRATION = "Aberration",
    PLANT = "Plant",
    OOZE = "Ooze",
    OTHER = "Other"
}

export enum Alignment {
    LAWFUL_GOOD = "Lawful Good",
    NEUTRAL_GOOD = "Neutral Good",
    CHAOTIC_GOOD = "Chaotic Good",
    LAWFUL_NEUTRAL = "Lawful Neutral",
    TRUE_NEUTRAL = "True Neutral",
    CHAOTIC_NEUTRAL = "Chaotic Neutral",
    LAWFUL_EVIL = "Lawful Evil",
    NEUTRAL_EVIL = "Neutral Evil",
    CHAOTIC_EVIL = "Chaotic Evil"
}

export enum Size {
    TINY = "Tiny",
    SMALL = "Small",
    MEDIUM = "Medium",
    LARGE = "Large",
    HUGE = "Huge",
    GARGANTUAN = "Gargantuan"
}

export enum DamageType {
    ACID = "Acid",
    BLUDGEONING = "Bludgeoning",
    COLD = "Cold",
    FIRE = "Fire",
    FORCE = "Force",
    LIGHTNING = "Lightning",
    NECROTIC = "Necrotic",
    PIERCING = "Piercing",
    POISON = "Poison",
    PSYCHIC = "Psychic",
    RADIANT = "Radiant",
    SLASHING = "Slashing",
    THUNDER = "Thunder"
}

export enum Condition {
    BLINDED = "Blinded",
    CHARMED = "Charmed",
    DEAFENED = "Deafened",
    FRIGHTENED = "Frightened",
    GRAPPLED = "Grappled",
    INCAPACITATED = "Incapacitated",
    INVISIBLE = "Invisible",
    PARALYZED = "Paralyzed",
    PETRIFIED = "Petrified",
    POISONED = "Poisoned",
    PRONE = "Prone",
    RESTRAINED = "Restrained",
    STUNNED = "Stunned",
    UNCONSCIOUS = "Unconscious"
}

export enum DiceValues {
    D4 = "d4",
    D6 = "d6",
    D8 = "d8",
    D10 = "d10",
    D12 = "d12",
    D20 = "d20",
    D100 = "d100"
}

export enum commonEXPValues {
    challengeRating0 = 10,
    challengeRating1_8 = 25,
    challengeRating1_4 = 50,
    challengeRating1_2 = 100,
    challengeRating1 = 200,
    challengeRating2 = 450,
    challengeRating3 = 700,
    challengeRating4 = 1100,
    challengeRating5 = 1800,
    challengeRating6 = 2300,
    challengeRating7 = 2900,
    challengeRating8 = 3900,
    challengeRating9 = 5000,
    challengeRating10 = 5900,
    challengeRating11 = 7200,
    challengeRating12 = 8400,
    challengeRating13 = 10000,
    challengeRating14 = 11500,
    challengeRating15 = 13000,
    challengeRating16 = 15000,
    challengeRating17 = 18000,
    challengeRating18 = 20000,
    challengeRating19 = 22000,
    challengeRating20 = 25000,
    challengeRating21 = 33000,
    challengeRating22 = 41000,
    challengeRating23 = 50000,
    challengeRating24 = 62000,
    challengeRating25 = 75000,
    challengeRating26 = 90000,
    challengeRating27 = 105000,
    challengeRating28 = 120000,
    challengeRating29 = 135000,
    challengeRating30 = 155000
};