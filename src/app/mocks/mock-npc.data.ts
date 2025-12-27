import { NPC } from '../models/npc.interfaces';

export const MOCK_ANCIENT_RED_DRAGON: NPC = 
{
    id: 'mock-1',
    name: 'Ancient Red Dragon',
    species: 'Dragon',
    creatureType: 'Dragon' as any,
    challengeRating: '24',
    experiencePoints: 62000,
    alignment: 'Chaotic Evil' as any,
    size: 'Gargantuan' as any,
    armorClass: 22,
    armorClassNote: '(natural armor)',
    hitPoints: 546,
    hitpointDice: '28d20+252',
    DamageResistances: [],
    DamageImmunities: ['Fire' as any],
    DamageVulnerabilities: [],
    ConditionImmunities: [],
    passivePerception: 26,
    passiveInvestigation: 19,
    passiveInsight: 20,
    proficiencyBonus: 7,
    isSpellcaster: true,
    SpellcasterLevel: 10,
    SpellcastingAbility: 'Charisma' as any,
    SpellSaveDC: 24,
    SpellAttackBonus: 16,
    hasLegendaryActions: true,
    LegendaryDescription: 'The dragon can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature\'s turn. The dragon regains spent legendary actions at the start of its turn.',
    createdByUserId: 'mock-user',
    attributes: 
    {
        id: 'attr-1',
        strength: 30,
        strength_modifier: 10,
        strength_save: 17,
        strength_save_proficiency: 'Proficient' as any,
        dexterity: 10,
        dexterity_modifier: 0,
        dexterity_save: 7,
        dexterity_save_proficiency: 'Proficient' as any,
        constitution: 29,
        constitution_modifier: 9,
        constitution_save: 16,
        constitution_save_proficiency: 'Proficient' as any,
        intelligence: 18,
        intelligence_modifier: 4,
        intelligence_save: 4,
        intelligence_save_proficiency: 'Untrained' as any,
        wisdom: 15,
        wisdom_modifier: 2,
        wisdom_save: 9,
        wisdom_save_proficiency: 'Proficient' as any,
        charisma: 23,
        charisma_modifier: 6,
        charisma_save: 13,
        charisma_save_proficiency: 'Proficient' as any
    },
    speed: 
    {
        id: 'speed-1',
        units: 'ft' as any,
        walk: 40,
        walkType: 'Walk' as any,
        fly: 80,
        flyType: 'Fly' as any,
        swim: 0,
        swimType: 'Swim' as any,
        burrow: 0,
        burrowType: 'Burrow' as any,
        climb: 40,
        climbType: 'Climb' as any
    },
    skills: {} as any,
    senses: 
    [
        {
            id: 'sense-1',
            type: 'Blindsight',
            range: 60,
            unit: 'ft' as any
        },
        {
            id: 'sense-2',
            type: 'Darkvision',
            range: 120,
            unit: 'ft' as any
        }
    ],
    traits: 
    [
        {
            id: 'trait-1',
            traitTitle: 'Legendary Resistance (3/Day)',
            traitDescription: 'If the dragon fails a saving throw, it can choose to succeed instead.'
        },
        {
            id: 'trait-2',
            traitTitle: 'Frightful Presence',
            traitDescription: 'Each creature of the dragon\'s choice that is within 120 feet of the dragon and aware of it must succeed on a DC 21 Wisdom saving throw or become frightened for 1 minute.'
        }
    ],
    actions: 
    [
        {
            id: 'action-1',
            actionName: 'Multiattack',
            actionDescription: 'The dragon can use its Frightful Presence. It then makes three attacks: one with its bite and two with its claws.',
            actionType: 'Action' as any,
            attackType: 'Combat Action' as any,
            attackBonus: null,
            damageDice: null,
            damageType: null
        },
        {
            id: 'action-2',
            actionName: 'Bite',
            actionDescription: 'Melee Weapon Attack: +17 to hit, reach 15 ft., one target. Hit: 21 (2d10 + 10) piercing damage plus 14 (4d6) fire damage.',
            actionType: 'Action' as any,
            attackType: 'Melee Weapon Attack' as any,
            attackBonus: 17,
            damageDice: '2d10+10',
            damageType: 'Piercing' as any
        },
        {
            id: 'action-3',
            actionName: 'Claw',
            actionDescription: 'Melee Weapon Attack: +17 to hit, reach 10 ft., one target. Hit: 17 (2d6 + 10) slashing damage.',
            actionType: 'Action' as any,
            attackType: 'Melee Weapon Attack' as any,
            attackBonus: 17,
            damageDice: '2d6+10',
            damageType: 'Slashing' as any
        },
        {
            id: 'action-4',
            actionName: 'Tail',
            actionDescription: 'Melee Weapon Attack: +17 to hit, reach 20 ft., one target. Hit: 19 (2d8 + 10) bludgeoning damage.',
            actionType: 'Action' as any,
            attackType: 'Melee Weapon Attack' as any,
            attackBonus: 17,
            damageDice: '2d8+10',
            damageType: 'Bludgeoning' as any
        },
        {
            id: 'action-5',
            actionName: 'Fire Breath',
            actionDescription: 'The dragon exhales fire in a 90-foot cone. Each creature in that area must make a DC 24 Dexterity saving throw, taking 91 (26d6) fire damage on a failed save, or half as much damage on a successful one.',
            actionType: 'Action' as any,
            attackType: 'Combat Action' as any,
            attackBonus: null,
            damageDice: '26d6',
            damageType: 'Fire' as any
        },
        {
            id: 'action-6',
            actionName: 'Wing Attack',
            actionDescription: 'The dragon beats its wings. Each creature within 15 feet of the dragon must succeed on a DC 25 Dexterity saving throw or take 17 (2d6 + 10) bludgeoning damage and be knocked prone.',
            actionType: 'Bonus Action' as any,
            attackType: 'Combat Action' as any,
            attackBonus: null,
            damageDice: '2d6+10',
            damageType: 'Bludgeoning' as any
        },
        {
            id: 'action-7',
            actionName: 'Counterspell',
            actionDescription: 'The dragon attempts to interrupt a creature in the process of casting a spell.',
            actionType: 'Reaction' as any,
            attackType: 'Combat Action' as any,
            attackBonus: null,
            damageDice: null,
            damageType: null
        },
        {
            id: 'action-8',
            actionName: 'Breathe',
            actionDescription: 'The dragon takes a deep breath (no action required).',
            actionType: 'Free Action' as any,
            attackType: 'Combat Action' as any,
            attackBonus: null,
            damageDice: null,
            damageType: null
        }
    ],
    spells: 
    [
        {
            id: 'spell-1',
            spellName: 'Prestidigitation',
            spellType: 'Transmutation' as any,
            spellDescription: 'A minor magical trick...',
            canbeUpcasted: false,
            spellUpcasting: null,
            spellLevel: 'Cantrip' as any,
            spellRange: '10 feet',
            spellDuration: 'Up to 1 hour',
            spellCastingTime: '1 action',
            spellComponents: ['Verbal', 'Somatic'],
            spellSaveDC: null,
            spellAttackBonus: null,
            damageDice: null,
            damageType: null
        },
        {
            id: 'spell-2',
            spellName: 'Fire Bolt',
            spellType: 'Evocation' as any,
            spellDescription: 'You hurl a mote of fire...',
            canbeUpcasted: false,
            spellUpcasting: null,
            spellLevel: 'Cantrip' as any,
            spellRange: '120 feet',
            spellDuration: 'Instantaneous',
            spellCastingTime: '1 action',
            spellComponents: ['Verbal', 'Somatic'],
            spellSaveDC: null,
            spellAttackBonus: 16,
            damageDice: '3d10',
            damageType: 'Fire'
        },
        {
            id: 'spell-3',
            spellName: 'Shield',
            spellType: 'Abjuration' as any,
            spellDescription: 'An invisible barrier of magical force appears...',
            canbeUpcasted: false,
            spellUpcasting: null,
            spellLevel: '1st Level' as any,
            spellRange: 'Self',
            spellDuration: '1 round',
            spellCastingTime: '1 reaction',
            spellComponents: ['Verbal', 'Somatic'],
            spellSaveDC: null,
            spellAttackBonus: null,
            damageDice: null,
            damageType: null
        },
        {
            id: 'spell-4',
            spellName: 'Dispel Magic',
            spellType: 'Abjuration' as any,
            spellDescription: 'Choose one creature, object, or magical effect...',
            canbeUpcasted: true,
            spellUpcasting: null,
            spellLevel: '3rd Level' as any,
            spellRange: '120 feet',
            spellDuration: 'Instantaneous',
            spellCastingTime: '1 action',
            spellComponents: ['Verbal', 'Somatic'],
            spellSaveDC: null,
            spellAttackBonus: null,
            damageDice: null,
            damageType: null
        },
        {
            id: 'spell-5',
            spellName: 'Wall of Fire',
            spellType: 'Evocation' as any,
            spellDescription: 'You create a wall of fire...',
            canbeUpcasted: true,
            spellUpcasting: null,
            spellLevel: '4th Level' as any,
            spellRange: '120 feet',
            spellDuration: 'Concentration, up to 1 minute',
            spellCastingTime: '1 action',
            spellComponents: ['Verbal', 'Somatic', 'Material'],
            spellSaveDC: 24,
            spellAttackBonus: null,
            damageDice: '5d8',
            damageType: 'Fire'
        }
    ],
    legendaryActions: 
    [
        {
            id: 'legendary-1',
            actionName: 'Detect',
            actionDescription: 'The dragon makes a Wisdom (Perception) check.',
            cost: 1
        },
        {
            id: 'legendary-2',
            actionName: 'Tail Attack',
            actionDescription: 'The dragon makes a tail attack.',
            cost: 1
        },
        {
            id: 'legendary-3',
            actionName: 'Wing Attack',
            actionDescription: 'The dragon beats its wings. Each creature within 15 feet of the dragon must succeed on a DC 25 Dexterity saving throw or take 17 (2d6 + 10) bludgeoning damage and be knocked prone. The dragon can then fly up to half its flying speed.',
            cost: 2
        }
    ]
};