import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany} from "typeorm"
import { NPC_Speed } from "./NPC_Speed"
import { NPC_Skills } from "./NPC_Skills"
import { NPC_Senses } from "./NPC_Senses"
import { NPCAttributes } from "./NPC_Attributes"
import { NPC_Traits } from "./NPC_Traits"
import { NPC_Actions } from "./NPC_Actions"
import { NPC_Legendary_Actions } from "./NPC_Legendary"
import { NPC_Spells } from "./NPC_Spells"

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

export enum Attributes{
    STRENGTH = "Strength",
    DEXTERITY = "Dexterity",
    CONSTITUTION = "Constitution",
    INTELLIGENCE = "Intelligence",
    WISDOM = "Wisdom",
    CHARISMA = "Charisma"
}

@Entity()
export class NPC {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    name: string

    @Column()
    species: string

    @Column({ type: "enum", enum: NPCType })
    creatureType: NPCType

    @Column({ default: "0" })
    challengeRating: string

    @Column({ default: 10 })
    experiencePoints: number

    @Column({ type: "enum", enum: Alignment })
    alignment: Alignment

    @Column({ type: "enum", enum: Size, default: Size.MEDIUM })
    size: Size

    @Column()
    armorClass: number

    @Column()
    armorClassNote: string

    @Column()
    hitPoints: number

    @Column()
    hitpointDice: string

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageResistances: DamageType[];

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageImmunities: DamageType[];

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageVulnerabilities: DamageType[];

    @Column({ type: "enum", enum: Condition, array: true })
    ConditionImmunities: Condition[];

    @Column({ default: 10})
    passivePerception: number

    @Column({ default: 10})
    passiveInvestigation: number

    @Column({ default: 10})
    passiveInsight: number

    @Column({ default: 2})
    proficiencyBonus: number

    @Column({ type: "boolean", default: false })
    isSpellcaster: boolean

    @Column({ nullable: true })
    SpellcasterLevel: number

    @Column({ type: "enum", enum: Attributes, nullable: true })
    SpellcastingAbility: Attributes

    @Column({ nullable: true })
    SpellSaveDC: number

    @Column({ nullable: true })
    SpellAttackBonus: number

    @Column({ type: "boolean", default: false })
    hasLegendaryActions: boolean

    @Column({ type: "text", nullable: true, default: "Can take 3 Legendary Actions, choosing from the options below. Only one legendary action can be used at a time, and only at the end of another creature's turn. Spent legendary actions are regained at the start of each turn." })
    LegendaryDescription: string

    @Column({ type: "uuid" })
    createdByUserId: string

    @OneToOne(() => NPCAttributes, { cascade: true, eager: true })
    @JoinColumn()
    attributes: NPCAttributes

    @OneToOne(() => NPC_Speed, { cascade: true, eager: true })
    @JoinColumn()
    speed: NPC_Speed

    @OneToOne(() => NPC_Skills, { cascade: true, eager: true })
    @JoinColumn()
    skills: NPC_Skills

    @OneToMany(() => NPC_Senses, senses => senses.npc, { cascade: true })
    senses: NPC_Senses[]

    @OneToMany(() => NPC_Traits, traits => traits.npc, { cascade: true })
    traits: NPC_Traits[]

    @OneToMany(() => NPC_Actions, actions => actions.npc, { cascade: true })
    actions: NPC_Actions[]

    @OneToMany(() => NPC_Spells, spells => spells.npc, { cascade: true })
    spells: NPC_Spells[]

    @OneToMany(() => NPC_Legendary_Actions, legendaryActions => legendaryActions.npc, { cascade: true })
    legendaryActions: NPC_Legendary_Actions[]
}
