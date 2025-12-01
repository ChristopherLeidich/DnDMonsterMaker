import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { NPC } from "./NPC"
import { DamageType, ActionTypes, AttackTypes } from "./utilitys/enum"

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
