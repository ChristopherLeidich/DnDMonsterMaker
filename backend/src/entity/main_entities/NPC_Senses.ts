import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { NPC } from "./NPC"
import { Senses, units } from "./utilitys/enum"

@Entity()
export class NPC_Senses {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ type: "varchar" })
    type: Senses | string

    @Column({ default: 0 })
    range: number

    @Column({ type: "enum", enum: units })
    unit: units

    @ManyToOne(() => NPC, npc => npc.senses, { onDelete: 'CASCADE', eager: true })
    npc: NPC
}