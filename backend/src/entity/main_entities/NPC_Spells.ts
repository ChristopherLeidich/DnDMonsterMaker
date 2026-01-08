import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { NPC } from "./NPC"
import { MagicSchool, SpellLevel, DamageType } from "./utilitys/enum"

@Entity()
export class NPC_Spells {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ nullable: true })
    spellName: string | null

    @Column({ type: "enum", enum: MagicSchool, nullable: true })
    spellType: MagicSchool | null | string

    @Column({ nullable: true })
    spellDescription: string | null

    @Column({ type: "boolean", nullable: true })
    canbeUpcasted: boolean | null

    @Column({ nullable: true })
    spellUpcasting: string | null

    @Column({ type: "enum", enum: SpellLevel, nullable: true })
    spellLevel: SpellLevel | null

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