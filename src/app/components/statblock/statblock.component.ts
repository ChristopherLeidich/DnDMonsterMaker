import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NPC } from '../../models/npc.interfaces';
import { NpcService } from '../../services/npc.service';
import { MOCK_ANCIENT_RED_DRAGON } from '../../mocks/mock-npc.data';

@Component
(
    {
        selector: 'app-statblock',
        imports: [CommonModule],
        templateUrl: './statblock.component.html',
        styleUrl: './statblock.component.scss'
    }
)
export class StatblockComponent implements OnInit 
{
    @Input() npcId?: string;
    @Input() npcData?: NPC;

    currentNpc?: NPC;
    isLoading = true;
    errorMessage = '';
    isMenuOpen = false;

    constructor
    (
        private npcService: NpcService,
        private route: ActivatedRoute,
        private router: Router
    ) {}

    ngOnInit(): void 
    {
        const routeId = this.route.snapshot.paramMap.get('id');
        
        if (this.npcData) 
        {
            this.currentNpc = this.npcData;
            this.isLoading = false;
        } 
        else if (routeId) 
        {
            this.loadNpcById(routeId);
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

    private loadNpcById
    (
        npcId: string
    ): void 
    {
        this.npcService.getNpcById(npcId).subscribe
        (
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
            }
        );
    }

    private loadMockData(): void 
    {
        this.currentNpc = MOCK_ANCIENT_RED_DRAGON;
        this.isLoading = false;
    }

    getActionsByType(): { type: string; actions: any[] }[] 
    {
        if (!this.currentNpc?.actions || this.currentNpc.actions.length === 0) 
        {
            return [];
        }

        const actionTypeOrder = ['Action', 'Bonus Action', 'Reaction', 'Free Action'];
        const groupedActions = new Map<string, any[]>();

        this.currentNpc.actions.forEach
        (
            action => 
            {
                const typeKey = action.actionType;
                if (!groupedActions.has(typeKey)) 
                {
                    groupedActions.set(typeKey, []);
                }
                groupedActions.get(typeKey)?.push(action);
            }
        );

        const result: { type: string; actions: any[] }[] = [];

        actionTypeOrder.forEach
        (
            type => 
            {
                if (groupedActions.has(type)) 
                {
                    const actionsOfType = groupedActions.get(type) || [];
                    const displayType = type === 'Action' ? 'Actions' : type + 's';
                    result.push({ type: displayType, actions: actionsOfType });
                }
            }
        );
        
        return result;
    }

    getAbilityModifierString
    (
        modifierValue: number
    ): string 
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

        const senseParts = this.currentNpc.senses.map
        (
            sense => `${sense.type} ${sense.range} ${sense.unit}`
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

        const spellLevelOrder = 
        [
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

        this.currentNpc.spells.forEach
        (
            spell => 
            {
                const levelKey = spell.spellLevel;
                if (!groupedSpells.has(levelKey)) 
                {
                    groupedSpells.set(levelKey, []);
                }
                groupedSpells.get(levelKey)?.push(spell.spellName);
            }
        );

        const result: { label: string; spells: string[] }[] = [];

        spellLevelOrder.forEach
        (
            level => 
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
            }
        );
        
        return result;
    }

    private calculateSpellSlots
    (
        spellLevel: number
    ): number 
    {
        const casterLevel = this.currentNpc?.SpellcasterLevel || 1;
        
        const spellSlotTable: { [key: number]: number[] } = 
        {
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

    navigateToEdit(): void 
    {
        if (this.currentNpc?.id) 
        {
            this.router.navigate(['/monster', this.currentNpc.id, 'edit']);
            this.isMenuOpen = false;
        }
    }

    toggleMenu
    (
        event: Event
    ): void 
    {
        event.stopPropagation();
        this.isMenuOpen = !this.isMenuOpen;
    }

    confirmDelete(): void 
    {
        if (!this.currentNpc) 
        {
            return;
        }

        const monsterName = this.currentNpc.name;
        const confirmationMessage = `Are you sure you want to delete "${monsterName}"? This action cannot be undone.`;
        
        if (confirm(confirmationMessage)) 
        {
            this.deleteMonster();
        }
        
        this.isMenuOpen = false;
    }

    private deleteMonster(): void 
    {
        if (!this.currentNpc?.id) 
        {
            return;
        }

        this.isLoading = true;
        
        this.npcService.deleteNpc(this.currentNpc.id).subscribe
        (
            {
                next: () => 
                {
                    console.log('Monster deleted successfully');
                    this.router.navigate(['/monster-list']);
                },
                error: (errorResponse) => 
                {
                    console.error('Error deleting monster:', errorResponse);
                    this.errorMessage = 'Failed to delete monster';
                    this.isLoading = false;
                }
            }
        );
    }
}