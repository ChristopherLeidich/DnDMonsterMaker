import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm"
import { NPC } from "./NPC"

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

@Entity()
export class NPC_Senses {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ type: "enum", enum: Senses })
    type: Senses

    @Column({ default: 0 })
    range: number

    @Column({ type: "enum", enum: units })
    unit: units

    @ManyToOne(() => NPC, npc => npc.senses, { onDelete: 'CASCADE', eager: true })
    npc: NPC
}