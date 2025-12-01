import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { DamageType, DiceValues, NPC } from "./NPC"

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

@Entity()
export class NPC_Spells {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ default: "New Spell" })
    spellName: string

    @Column({ type: "enum", enum: MagicSchool, nullable: true })
    spellType: MagicSchool | null | string

    @Column({ default: "Describe the spell here." })
    spellDescription: string

    @Column({ type: "boolean", nullable: true })
    canbeUpcasted: boolean | null

    @Column({ default: "Upcasting description goes here.", nullable: true })
    spellUpcasting: string | null

    @Column({ type: "enum", enum: SpellLevel, default: SpellLevel.CANTRIP })
    spellLevel: SpellLevel

    @Column({ nullable: true })
    spellRange: string | null

    @Column({ nullable: true })
    spellDuration: string | null

    @Column({ nullable: true })
    spellCastingTime: string | null

    @Column({ type: "simple-array", nullable: true })
    spellComponents: string[] | null

    @Column({ nullable: true })
    spellSaveDC: number | null

    @Column({ nullable: true })
    spellAttackBonus: number | null

    @Column({ type: "varchar", nullable: true })
    damageDice: string | null

    @Column({ type: "varchar", nullable: true })
    damageType: DamageType | string | null

    @ManyToOne(() => NPC, npc => npc.spells, { onDelete: 'CASCADE', eager: true })
    npc: NPC
}