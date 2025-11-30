import 
{
    NPCType,
    Alignment,
    Size,
    DamageType,
    Condition,
    Attributes,
    ProficiencyLevel,
    ActionTypes,
    AttackTypes,
    Senses,
    Units,
    MovementType,
    SpellLevel,
    MagicSchool
} from './npc.enums';

export interface NPCAttributes 
{
    id: string;
    strength: number;
    strength_modifier: number;
    strength_save: number;
    strength_save_proficiency: ProficiencyLevel;
    dexterity: number;
    dexterity_modifier: number;
    dexterity_save: number;
    dexterity_save_proficiency: ProficiencyLevel;
    constitution: number;
    constitution_modifier: number;
    constitution_save: number;
    constitution_save_proficiency: ProficiencyLevel;
    intelligence: number;
    intelligence_modifier: number;
    intelligence_save: number;
    intelligence_save_proficiency: ProficiencyLevel;
    wisdom: number;
    wisdom_modifier: number;
    wisdom_save: number;
    wisdom_save_proficiency: ProficiencyLevel;
    charisma: number;
    charisma_modifier: number;
    charisma_save: number;
    charisma_save_proficiency: ProficiencyLevel;
}

export interface NPCSpeed 
{
    id: string;
    units: Units;
    walk: number;
    walkType: MovementType;
    fly: number;
    flyType: MovementType;
    swim: number;
    swimType: MovementType;
    burrow: number;
    burrowType: MovementType;
    climb: number;
    climbType: MovementType;
}

export interface NPCSkills 
{
    id: string;
    athletics: number;
    athleticsAttribute: Attributes;
    athleticsProficiencie: ProficiencyLevel;
    acrobatics: number;
    acrobaticsAttribute: Attributes;
    acrobaticsProficiencie: ProficiencyLevel;
    sleightOfHand: number;
    sleightOfHandAttribute: Attributes;
    sleightOfHandProficiencie: ProficiencyLevel;
    arcana: number;
    arcanaAttribute: Attributes;
    arcanaProficiencie: ProficiencyLevel;
    history: number;
    historyAttribute: Attributes;
    historyProficiencie: ProficiencyLevel;
    investigation: number;
    investigationAttribute: Attributes;
    investigationProficiencie: ProficiencyLevel;
    nature: number;
    natureAttribute: Attributes;
    natureProficiencie: ProficiencyLevel;
    religion: number;
    religionAttribute: Attributes;
    religionProficiencie: ProficiencyLevel;
    animalHandling: number;
    animalHandlingAttribute: Attributes;
    animalHandlingProficiencie: ProficiencyLevel;
    insight: number;
    insightAttribute: Attributes;
    insightProficiencie: ProficiencyLevel;
    medicine: number;
    medicineAttribute: Attributes;
    medicineProficiencie: ProficiencyLevel;
    perception: number;
    perceptionAttribute: Attributes;
    perceptionProficiencie: ProficiencyLevel;
    survival: number;
    survivalAttribute: Attributes;
    survivalProficiencie: ProficiencyLevel;
    deception: number;
    deceptionAttribute: Attributes;
    deceptionProficiencie: ProficiencyLevel;
    intimidation: number;
    intimidationAttribute: Attributes;
    intimidationProficiencie: ProficiencyLevel;
    performance: number;
    performanceAttribute: Attributes;
    performanceProficiencie: ProficiencyLevel;
    persuasion: number;
    persuasionAttribute: Attributes;
    persuasionProficiencie: ProficiencyLevel;
}

export interface NPCSenses 
{
    id: string;
    type: Senses | string;
    range: number;
    unit: Units;
}

export interface NPCTraits 
{
    id: string;
    traitTitle: string;
    traitDescription: string;
}

export interface NPCActions 
{
    id: string;
    actionName: string;
    actionDescription: string;
    actionType: ActionTypes;
    attackType: AttackTypes | null;
    attackBonus: number | null;
    damageDice: string | null;
    damageType: DamageType | null;
}

export interface NPCLegendaryActions 
{
    id: string;
    actionName: string;
    actionDescription: string;
    cost: number;
}

export interface NPCSpells 
{
    id: string;
    spellName: string;
    spellType: MagicSchool | null;
    spellDescription: string;
    canbeUpcasted: boolean | null;
    spellUpcasting: string | null;
    spellLevel: SpellLevel;
    spellRange: string | null;
    spellDuration: string | null;
    spellCastingTime: string | null;
    spellComponents: string[] | null;
    spellSaveDC: number | null;
    spellAttackBonus: number | null;
    damageDice: string | null;
    damageType: DamageType | string | null;
}

export interface NPC 
{
    id: string;
    name: string;
    species: string;
    creatureType: NPCType;
    challengeRating: string;
    experiencePoints: number;
    alignment: Alignment;
    size: Size;
    armorClass: number;
    armorClassNote: string;
    hitPoints: number;
    hitpointDice: string;
    DamageResistances: DamageType[];
    DamageImmunities: DamageType[];
    DamageVulnerabilities: DamageType[];
    ConditionImmunities: Condition[];
    passivePerception: number;
    passiveInvestigation: number;
    passiveInsight: number;
    proficiencyBonus: number;
    isSpellcaster: boolean;
    SpellcasterLevel: number;
    SpellcastingAbility: Attributes;
    SpellSaveDC: number;
    SpellAttackBonus: number;
    hasLegendaryActions: boolean;
    LegendaryDescription: string;
    createdByUserId: string;
    attributes: NPCAttributes;
    speed: NPCSpeed;
    skills: NPCSkills;
    senses: NPCSenses[];
    traits: NPCTraits[];
    actions: NPCActions[];
    spells: NPCSpells[];
    legendaryActions: NPCLegendaryActions[];
}