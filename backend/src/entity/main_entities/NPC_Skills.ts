import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

export enum Attributes {
    STRENGTH = "Strength",
    DEXTERITY = "Dexterity",
    CONSTITUTION = "Constitution",
    INTELLIGENCE = "Intelligence",
    WISDOM = "Wisdom",
    CHARISMA = "Charisma"
}

export enum ProficiencieLevel {
    UNTRAINED = "Untrained",
    HALF_PROFICIENT = "Half Proficient",
    PROFICIENT = "Proficient",
    EXPERT = "Expert"
}

@Entity()
export class NPC_Skills {
    @PrimaryGeneratedColumn("uuid")
    id: string

    // Strength

    @Column()
    athletics: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.STRENGTH })
    athleticsAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    athleticsProficiencie: ProficiencieLevel

    // Dexterity

    @Column()
    acrobatics: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.DEXTERITY })
    acrobaticsAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    acrobaticsProficiencie: ProficiencieLevel

    @Column()
    sleightOfHand: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.DEXTERITY })
    sleightOfHandAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    sleightOfHandProficiencie: ProficiencieLevel

    // Constitution

    // Intelligence

    @Column()
    arcana: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.INTELLIGENCE })
    arcanaAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    arcanaProficiencie: ProficiencieLevel

    @Column()
    history: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.INTELLIGENCE })
    historyAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    historyProficiencie: ProficiencieLevel

    @Column()
    investigation: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.INTELLIGENCE })   
    investigationAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    investigationProficiencie: ProficiencieLevel

    @Column()
    nature: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.INTELLIGENCE })
    natureAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    natureProficiencie: ProficiencieLevel

    @Column()
    religion: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.INTELLIGENCE })
    religionAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    religionProficiencie: ProficiencieLevel

    // Wisdom

    @Column()
    animalHandling: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.WISDOM })
    animalHandlingAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    animalHandlingProficiencie: ProficiencieLevel

    @Column()
    insight: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.WISDOM })
    insightAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    insightProficiencie: ProficiencieLevel

    @Column()
    medicine: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.WISDOM })
    medicineAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    medicineProficiencie: ProficiencieLevel

    @Column()
    perception: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.WISDOM })
    perceptionAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    perceptionProficiencie: ProficiencieLevel

    @Column()
    survival: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.WISDOM })
    survivalAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    survivalProficiencie: ProficiencieLevel

    // Charisma

    @Column()
    deception: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.CHARISMA })
    deceptionAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    deceptionProficiencie: ProficiencieLevel

    @Column()
    intimidation: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.CHARISMA })
    intimidationAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    intimidationProficiencie: ProficiencieLevel

    @Column()
    performance: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.CHARISMA })
    performanceAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    performanceProficiencie: ProficiencieLevel

    @Column()
    persuasion: number

    @Column({ type: "enum", enum: Attributes, default: Attributes.CHARISMA })
    persuasionAttribute: Attributes

    @Column({ type: "enum", enum: ProficiencieLevel, default: ProficiencieLevel.UNTRAINED })
    persuasionProficiencie: ProficiencieLevel
}

