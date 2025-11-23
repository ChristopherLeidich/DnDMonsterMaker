import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"
import { units } from "./NPC_Senses"

export enum MovementType {
    WALK = "Walk",
    FLY = "Fly",
    SWIM = "Swim",
    BURROW = "Burrow",
    CLIMB = "Climb"
}

@Entity()
export class NPC_Speed {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ default: units.FT })
    units: units

    @Column({ default: 30 })
    walk: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.WALK })
    walkType: MovementType

    @Column({ default: 0 })
    fly: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.FLY })
    flyType: MovementType

    @Column({ default: 0 })
    swim: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.SWIM })
    swimType: MovementType

    @Column({ default: 0 })
    burrow: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.BURROW })
    burrowType: MovementType

    @Column({ default: 0 })
    climb: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.CLIMB })
    climbType: MovementType
}
