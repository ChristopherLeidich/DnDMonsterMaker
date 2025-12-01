import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { NPC } from "./NPC"

@Entity()
export class NPC_Legendary_Actions {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ default: "New Legendary Action" })
    actionName: string

    @Column({ default: "Describe the legendary action here." })
    actionDescription: string

    @Column()
    cost: number

    @ManyToOne(() => NPC, npc => npc.legendaryActions, { onDelete: 'CASCADE', eager: true })
    npc: NPC
}