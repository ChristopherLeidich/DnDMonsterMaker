import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { ProficiencieLevel } from "./utilitys/enum";

@Entity()
export class NPCAttributes {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ default: 0 })
    strength: number;

    @Column({ default: 0 })
    strength_modifier: number;

    @Column({ default: 0 })
    strength_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    strength_save_proficiency: ProficiencieLevel;

    @Column({ default: 0 })
    dexterity: number;

    @Column({ default: 0 })
    dexterity_modifier: number;

    @Column({ default: 0 })
    dexterity_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    dexterity_save_proficiency: ProficiencieLevel;

    @Column({ default: 0 })
    constitution: number;

    @Column({ default: 0 })
    constitution_modifier: number;

    @Column({ default: 0 })
    constitution_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    constitution_save_proficiency: ProficiencieLevel;

    @Column({ default: 0 })
    intelligence: number;

    @Column({ default: 0 })
    intelligence_modifier: number;

    @Column({ default: 0 })
    intelligence_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    intelligence_save_proficiency: ProficiencieLevel;

    @Column({ default: 0 })
    wisdom: number;

    @Column({ default: 0 })
    wisdom_modifier: number;

    @Column({ default: 0 })
    wisdom_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    wisdom_save_proficiency: ProficiencieLevel;

    @Column({ default: 0 })
    charisma: number;

    @Column({ default: 0 })
    charisma_modifier: number;

    @Column({ default: 0 })
    charisma_save: number;

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    charisma_save_proficiency: ProficiencieLevel;
}