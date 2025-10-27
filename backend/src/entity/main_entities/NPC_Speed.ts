import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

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

    @Column({ default: 30 })
    walk: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.WALK })
    walkType: MovementType

    @Column()
    fly: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.FLY })
    flyType: MovementType

    @Column()
    swim: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.SWIM })
    swimType: MovementType

    @Column()
    burrow: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.BURROW })
    burrowType: MovementType

    @Column()
    climb: number

    @Column({ type: "enum", enum: MovementType, default: MovementType.CLIMB })
    climbType: MovementType
}
