import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NPC } from '../../models/npc.interfaces';
import { NpcService } from '../../services/npc.service';

@Component(
{
    selector: 'app-statblock',
    imports: [CommonModule],
    templateUrl: './statblock.component.html',
    styleUrl: './statblock.component.scss'
})
export class StatblockComponent implements OnInit 
{
    @Input() npcId?: string;
    @Input() npcData?: NPC;

    currentNpc?: NPC;
    isLoading = true;
    errorMessage = '';

    constructor(private npcService: NpcService) 
    {
    }

    ngOnInit(): void 
    {
        if (this.npcData) 
        {
            this.currentNpc = this.npcData;
            this.isLoading = false;
        } 
        else if (this.npcId) 
        {
            this.loadNpcById(this.npcId);
        } 
        else 
        {
            this.loadMockData();
        }
    }

    private loadNpcById(npcId: string): void 
    {
        this.npcService.getNpcById(npcId).subscribe(
        {
            next: (npcResponse) => 
            {
                this.currentNpc = npcResponse;
                this.isLoading = false;
            },
            error: (errorResponse) => 
            {
                console.error('Error loading NPC:', errorResponse);
                this.errorMessage = 'Failed to load monster data';
                this.isLoading = false;
            }
        });
    }

    private loadMockData(): void 
    {
        this.currentNpc = {
            id: 'mock-1',
            name: 'Goblin Shaman',
            species: 'Goblinoid',
            creatureType: 'Humanoid' as any,
            challengeRating: '2',
            experiencePoints: 450,
            alignment: 'Neutral Evil' as any,
            size: 'Small' as any,
            armorClass: 13,
            armorClassNote: '(leather armor)',
            hitPoints: 27,
            hitpointDice: '6d6+6',
            DamageResistances: [],
            DamageImmunities: [],
            DamageVulnerabilities: [],
            ConditionImmunities: [],
            passivePerception: 11,
            passiveInvestigation: 10,
            passiveInsight: 13,
            proficiencyBonus: 2,
            isSpellcaster: true,
            SpellcasterLevel: 3,
            SpellcastingAbility: 'Wisdom' as any,
            SpellSaveDC: 13,
            SpellAttackBonus: 5,
            hasLegendaryActions: false,
            LegendaryDescription: '',
            createdByUserId: 'mock-user',
            attributes: {
                id: 'attr-1',
                strength: 8,
                strength_modifier: -1,
                strength_save: -1,
                strength_save_proficiency: 'Untrained' as any,
                dexterity: 14,
                dexterity_modifier: 2,
                dexterity_save: 2,
                dexterity_save_proficiency: 'Untrained' as any,
                constitution: 12,
                constitution_modifier: 1,
                constitution_save: 1,
                constitution_save_proficiency: 'Untrained' as any,
                intelligence: 10,
                intelligence_modifier: 0,
                intelligence_save: 0,
                intelligence_save_proficiency: 'Untrained' as any,
                wisdom: 16,
                wisdom_modifier: 3,
                wisdom_save: 5,
                wisdom_save_proficiency: 'Proficient' as any,
                charisma: 12,
                charisma_modifier: 1,
                charisma_save: 1,
                charisma_save_proficiency: 'Untrained' as any
            },
            speed: {
                id: 'speed-1',
                units: 'ft' as any,
                walk: 30,
                walkType: 'Walk' as any,
                fly: 0,
                flyType: 'Fly' as any,
                swim: 0,
                swimType: 'Swim' as any,
                burrow: 0,
                burrowType: 'Burrow' as any,
                climb: 0,
                climbType: 'Climb' as any
            },
            skills: {} as any,
            senses: [
                {
                    id: 'sense-1',
                    type: 'Darkvision',
                    range: 60,
                    unit: 'ft' as any
                }
            ],
            traits: [
                {
                    id: 'trait-1',
                    traitTitle: 'Nimble Escape',
                    traitDescription: 'The goblin can take the Disengage or Hide action as a bonus action on each of its turns.'
                }
            ],
            actions: [
                {
                    id: 'action-1',
                    actionName: 'Staff',
                    actionDescription: 'Melee Weapon Attack: +1 to hit, reach 5 ft., one target. Hit: 2 (1d6 - 1) bludgeoning damage.',
                    actionType: 'Action' as any,
                    attackType: 'Melee Weapon Attack' as any,
                    attackBonus: 1,
                    damageDice: '1d6-1',
                    damageType: 'Bludgeoning' as any
                }
            ],
            spells: [
                {
                    id: 'spell-1',
                    spellName: 'Guidance',
                    spellType: 'Divination' as any,
                    spellDescription: 'You touch one willing creature...',
                    canbeUpcasted: false,
                    spellUpcasting: null,
                    spellLevel: 'Cantrip' as any,
                    spellRange: 'Touch',
                    spellDuration: 'Concentration, up to 1 minute',
                    spellCastingTime: '1 action',
                    spellComponents: ['Verbal', 'Somatic'],
                    spellSaveDC: null,
                    spellAttackBonus: null,
                    damageDice: null,
                    damageType: null
                },
                {
                    id: 'spell-2',
                    spellName: 'Sacred Flame',
                    spellType: 'Evocation' as any,
                    spellDescription: 'Flame-like radiance descends...',
                    canbeUpcasted: false,
                    spellUpcasting: null,
                    spellLevel: 'Cantrip' as any,
                    spellRange: '60 feet',
                    spellDuration: 'Instantaneous',
                    spellCastingTime: '1 action',
                    spellComponents: ['Verbal', 'Somatic'],
                    spellSaveDC: 13,
                    spellAttackBonus: null,
                    damageDice: '1d8',
                    damageType: 'Radiant'
                },
                {
                    id: 'spell-3',
                    spellName: 'Cure Wounds',
                    spellType: 'Evocation' as any,
                    spellDescription: 'A creature you touch regains hit points...',
                    canbeUpcasted: true,
                    spellUpcasting: 'When you cast this spell using a spell slot of 2nd level or higher...',
                    spellLevel: '1st Level' as any,
                    spellRange: 'Touch',
                    spellDuration: 'Instantaneous',
                    spellCastingTime: '1 action',
                    spellComponents: ['Verbal', 'Somatic'],
                    spellSaveDC: null,
                    spellAttackBonus: null,
                    damageDice: '1d8+3',
                    damageType: null
                },
                {
                    id: 'spell-4',
                    spellName: 'Bless',
                    spellType: 'Enchantment' as any,
                    spellDescription: 'You bless up to three creatures...',
                    canbeUpcasted: true,
                    spellUpcasting: null,
                    spellLevel: '1st Level' as any,
                    spellRange: '30 feet',
                    spellDuration: 'Concentration, up to 1 minute',
                    spellCastingTime: '1 action',
                    spellComponents: ['Verbal', 'Somatic', 'Material'],
                    spellSaveDC: null,
                    spellAttackBonus: null,
                    damageDice: null,
                    damageType: null
                },
                {
                    id: 'spell-5',
                    spellName: 'Hold Person',
                    spellType: 'Enchantment' as any,
                    spellDescription: 'Choose a humanoid that you can see...',
                    canbeUpcasted: true,
                    spellUpcasting: null,
                    spellLevel: '2nd Level' as any,
                    spellRange: '60 feet',
                    spellDuration: 'Concentration, up to 1 minute',
                    spellCastingTime: '1 action',
                    spellComponents: ['Verbal', 'Somatic', 'Material'],
                    spellSaveDC: 13,
                    spellAttackBonus: null,
                    damageDice: null,
                    damageType: null
                }
            ],
            legendaryActions: []
        };
        this.isLoading = false;
    }

    getAbilityModifierString(modifierValue: number): string 
    {
        return modifierValue >= 0 ? `+${modifierValue}` : `${modifierValue}`;
    }

    getSpeedString(): string 
    {
        if (!this.currentNpc?.speed) return '';
        
        const speedParts: string[] = [];
        const speedData = this.currentNpc.speed;

        if (speedData.walk > 0) 
        {
            speedParts.push(`${speedData.walk} ${speedData.units}`);
        }
        if (speedData.fly > 0) 
        {
            speedParts.push(`fly ${speedData.fly} ${speedData.units}`);
        }
        if (speedData.swim > 0) 
        {
            speedParts.push(`swim ${speedData.swim} ${speedData.units}`);
        }
        if (speedData.burrow > 0) 
        {
            speedParts.push(`burrow ${speedData.burrow} ${speedData.units}`);
        }
        if (speedData.climb > 0) 
        {
            speedParts.push(`climb ${speedData.climb} ${speedData.units}`);
        }

        return speedParts.join(', ');
    }

    getSensesString(): string 
    {
        if (!this.currentNpc?.senses || this.currentNpc.senses.length === 0) 
        {
            return `passive Perception ${this.currentNpc?.passivePerception || 10}`;
        }

        const senseParts = this.currentNpc.senses.map(sense => 
            `${sense.type} ${sense.range} ${sense.unit}`
        );
        
        senseParts.push(`passive Perception ${this.currentNpc.passivePerception}`);
        
        return senseParts.join(', ');
    }

    getSpellcasterLevelText(): string 
    {
        const level = this.currentNpc?.SpellcasterLevel || 1;
        if (level === 1) return '1st';
        if (level === 2) return '2nd';
        if (level === 3) return '3rd';
        return `${level}th`;
    }

    getSpellsByLevel(): { label: string; spells: string[] }[] 
    {
        if (!this.currentNpc?.spells || this.currentNpc.spells.length === 0) 
        {
            return [];
        }

        const spellLevelOrder = [
            'Cantrip',
            '1st Level',
            '2nd Level',
            '3rd Level',
            '4th Level',
            '5th Level',
            '6th Level',
            '7th Level',
            '8th Level',
            '9th Level'
        ];

        const groupedSpells = new Map<string, string[]>();

        this.currentNpc.spells.forEach(spell => 
        {
            const levelKey = spell.spellLevel;
            if (!groupedSpells.has(levelKey)) 
            {
                groupedSpells.set(levelKey, []);
            }
            groupedSpells.get(levelKey)?.push(spell.spellName);
        });

        const result: { label: string; spells: string[] }[] = [];

        spellLevelOrder.forEach(level => 
        {
            if (groupedSpells.has(level)) 
            {
                const spellNames = groupedSpells.get(level) || [];
                let label = '';

                if (level === 'Cantrip') 
                {
                    label = 'Cantrips (at will)';
                } 
                else 
                {
                    const levelNum = parseInt(level.charAt(0));
                    const slots = this.calculateSpellSlots(levelNum);
                    label = `${level} (${slots} slot${slots > 1 ? 's' : ''})`;
                }

                result.push({ label, spells: spellNames });
            }
        });

        return result;
    }

    private calculateSpellSlots(spellLevel: number): number 
    {
        const casterLevel = this.currentNpc?.SpellcasterLevel || 1;
        
        const spellSlotTable: { [key: number]: number[] } = {
            1: [2, 0, 0, 0, 0, 0, 0, 0, 0],
            2: [3, 0, 0, 0, 0, 0, 0, 0, 0],
            3: [4, 2, 0, 0, 0, 0, 0, 0, 0],
            4: [4, 3, 0, 0, 0, 0, 0, 0, 0],
            5: [4, 3, 2, 0, 0, 0, 0, 0, 0],
            6: [4, 3, 3, 0, 0, 0, 0, 0, 0],
            7: [4, 3, 3, 1, 0, 0, 0, 0, 0],
            8: [4, 3, 3, 2, 0, 0, 0, 0, 0],
            9: [4, 3, 3, 3, 1, 0, 0, 0, 0],
            10: [4, 3, 3, 3, 2, 0, 0, 0, 0],
            11: [4, 3, 3, 3, 2, 1, 0, 0, 0],
            12: [4, 3, 3, 3, 2, 1, 0, 0, 0],
            13: [4, 3, 3, 3, 2, 1, 1, 0, 0],
            14: [4, 3, 3, 3, 2, 1, 1, 0, 0],
            15: [4, 3, 3, 3, 2, 1, 1, 1, 0],
            16: [4, 3, 3, 3, 2, 1, 1, 1, 0],
            17: [4, 3, 3, 3, 2, 1, 1, 1, 1],
            18: [4, 3, 3, 3, 3, 1, 1, 1, 1],
            19: [4, 3, 3, 3, 3, 2, 1, 1, 1],
            20: [4, 3, 3, 3, 3, 2, 2, 1, 1]
        };

        const slots = spellSlotTable[casterLevel] || [0, 0, 0, 0, 0, 0, 0, 0, 0];
        return slots[spellLevel - 1] || 0;
    }
}