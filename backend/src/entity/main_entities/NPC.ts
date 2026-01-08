import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm"
import { NPC_Speed } from "./NPC_Speed"
import { NPC_Skills } from "./NPC_Skills"
import { NPC_Senses } from "./NPC_Senses"
import { NPCAttributes } from "./NPC_Attributes"
import { NPC_Traits } from "./NPC_Traits"
import { NPC_Actions } from "./NPC_Actions"
import { NPC_Legendary_Actions } from "./NPC_Legendary"
import { NPC_Spells } from "./NPC_Spells"
import { Alignment, Size, DamageType, Condition, NPCType, Attributes } from "./utilitys/enum"

@Entity()
export class NPC {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    name: string

    @Column()
    species: string

    @Column({ type: "enum", enum: NPCType })
    creatureType: NPCType | string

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

    @Column({ default: 10 })
    passivePerception: number

    @Column({ default: 10 })
    passiveInvestigation: number

    @Column({ default: 10 })
    passiveInsight: number

    @Column({ default: 2 })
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

    @Column({ type: "int", nullable: true, default: 3 })
    LegendaryCount: number

    @Column({ nullable: true })
    createdByUserId: string

    @Column({ type: "boolean", default: true})
    public: boolean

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

    @OneToMany(() => NPC_Traits, traits => traits.npc, { cascade: true, eager: true })
    traits: NPC_Traits[]

    @OneToMany(() => NPC_Actions, actions => actions.npc, { cascade: true, eager: true })
    actions: NPC_Actions[]

    @OneToMany(() => NPC_Spells, spells => spells.npc, { cascade: true })
    spells: NPC_Spells[]

    @OneToMany(() => NPC_Legendary_Actions, legendaryActions => legendaryActions.npc, { cascade: true, eager: true })
    legendaryActions: NPC_Legendary_Actions[]
}
