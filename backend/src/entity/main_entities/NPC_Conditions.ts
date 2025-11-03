import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export enum Condition {
    BLINDED = "Blinded",
    CHARMED = "Charmed",
    DEAFENED = "Deafened",
    FRIGHTENED = "Frightened",
    GRAPPLED = "Grappled",
    INCAPACITATED = "Incapacitated",
    INVISIBLE = "Invisible",
    PARALYZED = "Paralyzed",
    PETRIFIED = "Petrified",
    POISONED = "Poisoned",
    PRONE = "Prone",
    RESTRAINED = "Restrained",
    STUNNED = "Stunned",
    UNCONSCIOUS = "Unconscious"
}

