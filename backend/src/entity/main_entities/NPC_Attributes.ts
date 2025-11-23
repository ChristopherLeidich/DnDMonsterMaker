import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { ProficiencieLevel } from "./NPC_Skills";

@Entity()
export class NPCAttributes {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    strength: number;

    @Column()
    strength_modifier: number;

    @Column()
    strength_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    strength_save_proficiency: ProficiencieLevel;

    @Column()
    dexterity: number;

    @Column()
    dexterity_modifier: number;

    @Column()
    dexterity_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    dexterity_save_proficiency: ProficiencieLevel;

    @Column()
    constitution: number;

    @Column()
    constitution_modifier: number;

    @Column()
    constitution_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    constitution_save_proficiency: ProficiencieLevel;

    @Column()
    intelligence: number;

    @Column()
    intelligence_modifier: number;

    @Column()
    intelligence_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    intelligence_save_proficiency: ProficiencieLevel;

    @Column()
    wisdom: number;

    @Column()
    wisdom_modifier: number;

    @Column()
    wisdom_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    wisdom_save_proficiency: ProficiencieLevel;

    @Column()
    charisma: number;

    @Column()
    charisma_modifier: number;

    @Column()
    charisma_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    charisma_save_proficiency: ProficiencieLevel;
}