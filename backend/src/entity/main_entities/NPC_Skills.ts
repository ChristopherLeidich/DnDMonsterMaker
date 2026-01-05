import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"
import { Attributes, ProficiencieLevel } from "./utilitys/enum"

@Entity()
export class NPC_Skills {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({default: 0})
    athletics: number

    @Column({default: 0})
    acrobatics: number

    @Column({default: 0})
    sleightOfHand: number

    @Column({default: 0})
    arcana: number

    @Column({default: 0})
    history: number

    @Column({default: 0})
    investigation: number

    @Column({default: 0})
    nature: number

    @Column({default: 0})
    religion: number

    @Column({default: 0})
    animalHandling: number

    @Column({default: 0})
    insight: number

    @Column({default: 0})
    medicine: number

    @Column({default: 0})
    perception: number

    @Column({default: 0})
    survival: number

    @Column({default: 0})
    deception: number

    @Column({default: 0})
    intimidation: number

    @Column({default: 0})
    performance: number

    @Column({default: 0})
    persuasion: number
}

