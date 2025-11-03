import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export enum DamageType {
    ACID = "Acid",
    BLUDGEONING = "Bludgeoning",
    COLD = "Cold",
    FIRE = "Fire",
    FORCE = "Force",
    LIGHTNING = "Lightning",
    NECROTIC = "Necrotic",
    PIERCING = "Piercing",
    POISON = "Poison",
    PSYCHIC = "Psychic",
    RADIANT = "Radiant",
    SLASHING = "Slashing",
    THUNDER = "Thunder"
}

@Entity()
export class Damage_Resistances {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageType: DamageType[];
}

@Entity()
export class Damage_Immunities {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageType: DamageType[];
}

@Entity()
export class Damage_Vulnerabilities {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "enum", enum: DamageType, array: true })
    DamageType: DamageType[];
}