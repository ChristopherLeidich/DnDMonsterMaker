import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { DamageType, NPC } from "./NPC"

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

@Entity()
export class NPC_Actions {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ default: "New Action" })
    actionName: string

    @Column({ default: "Describe the action here." })
    actionDescription: string

    @Column({ type: "enum", enum: ActionTypes, default: ActionTypes.ACTION })
    actionType: ActionTypes

    @Column({ type: "enum", enum: AttackTypes, nullable: true })
    attackType: AttackTypes | null

    @Column({ nullable: true })
    attackBonus: number | null

    @Column({ nullable: true })
    damageDice: string | null

    @Column({ type: "varchar", nullable: true })
    damageType: DamageType | null

    @ManyToOne(() => NPC, npc => npc.actions, { onDelete: 'CASCADE', eager: true })
    npc: NPC
}
