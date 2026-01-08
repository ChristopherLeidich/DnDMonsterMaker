import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { NPC } from "./NPC";

@Entity()
export class NPC_Traits {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({default: "new trait"})
    traitTitle: string

    @Column({type: "text", default: "describe your trait here"})
    traitDescription: string

    @ManyToOne(() => NPC, npc => npc.traits)
    npc: NPC;
}

