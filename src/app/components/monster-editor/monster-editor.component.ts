import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NpcService } from '../../services/npc.service';
import { NPCType, Alignment, Size, ActionTypes, AttackTypes, DamageType } from '../../models/npc.enums';

@Component(
{
    selector: 'app-monster-editor',
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './monster-editor.component.html',
    styleUrl: './monster-editor.component.scss'
})
export class MonsterEditorComponent implements OnInit 
{
    monsterForm!: FormGroup;
    isEditMode = false;
    monsterId?: string;
    isLoading = false;
    errorMessage = '';

    npcTypes = Object.values(NPCType);
    alignments = Object.values(Alignment);
    sizes = Object.values(Size);
    actionTypes = Object.values(ActionTypes);
    attackTypes = Object.values(AttackTypes);
    damageTypes = Object.values(DamageType);

    constructor(
        private formBuilder: FormBuilder,
        private npcService: NpcService,
        private route: ActivatedRoute,
        private router: Router
    ) 
    {
    }

    ngOnInit(): void 
    {
        this.initializeForm();
        this.checkEditMode();
    }

    private initializeForm(): void 
    {
        this.monsterForm = this.formBuilder.group(
        {
            name: ['', [Validators.required, Validators.minLength(2)]],
            species: ['', Validators.required],
            creatureType: [NPCType.HUMANOID, Validators.required],
            alignment: [Alignment.TRUE_NEUTRAL, Validators.required],
            size: [Size.MEDIUM, Validators.required],
            challengeRating: ['1', Validators.required],
            experiencePoints: [200, [Validators.required, Validators.min(0)]],
            armorClass: [10, [Validators.required, Validators.min(1)]],
            armorClassNote: [''],
            hitPoints: [10, [Validators.required, Validators.min(1)]],
            hitpointDice: ['2d8', Validators.required],
            proficiencyBonus: [2, [Validators.required, Validators.min(1)]],
            passivePerception: [10, Validators.required],
            passiveInvestigation: [10, Validators.required],
            passiveInsight: [10, Validators.required],
            strength: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            dexterity: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            constitution: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            intelligence: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            wisdom: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            charisma: [10, [Validators.required, Validators.min(1), Validators.max(99)]],
            traits: this.formBuilder.array([]),
            actions: this.formBuilder.array([]),
            hasLegendaryActions: [false],
            legendaryActionCount: [3, [Validators.min(1), Validators.max(10)]],
            legendaryActions: this.formBuilder.array([])
        });

        this.setupLegendaryActionsListener();
    }

    private setupLegendaryActionsListener(): void
    {
        const hasLegendaryActionsControl = this.monsterForm.get('hasLegendaryActions');
        
        hasLegendaryActionsControl?.valueChanges.subscribe(
            (hasLegendaryActionsEnabled: boolean) => 
            {
                const legendaryActionCountControl = this.monsterForm.get('legendaryActionCount');
                
                if (hasLegendaryActionsEnabled) 
                {
                    legendaryActionCountControl?.enable();
                } 
                else 
                {
                    legendaryActionCountControl?.disable();
                    this.clearAllLegendaryActions();
                }
            }
        );

        this.monsterForm.get('legendaryActionCount')?.disable();
    }

    get traitsFormArray(): FormArray 
    {
        return this.monsterForm.get('traits') as FormArray;
    }

    get actionsFormArray(): FormArray 
    {
        return this.monsterForm.get('actions') as FormArray;
    }

    get legendaryActionsFormArray(): FormArray 
    {
        return this.monsterForm.get('legendaryActions') as FormArray;
    }

    get hasLegendaryActionsEnabled(): boolean
    {
        return this.monsterForm.get('hasLegendaryActions')?.value === true;
    }

    createTraitFormGroup(): FormGroup 
    {
        return this.formBuilder.group(
            {
                traitTitle: ['', Validators.required],
                traitDescription: ['', Validators.required]
            }
        );
    }

    createActionFormGroup(): FormGroup 
    {
        return this.formBuilder.group(
            {
                actionName: ['', Validators.required],
                actionDescription: ['', Validators.required],
                actionType: [ActionTypes.ACTION, Validators.required],
                attackType: [AttackTypes.COMBAT_ACTION],
                attackBonus: [null],
                damageDice: [''],
                damageType: [null]
            }
        );
    }

    createLegendaryActionFormGroup(): FormGroup 
    {
        return this.formBuilder.group(
            {
                actionName: ['New Legendary Action', Validators.required],
                actionDescription: ['Describe the legendary action here.', Validators.required],
                cost: [1, [Validators.required, Validators.min(1), Validators.max(3)]]
            }
        );
    }

    addTrait(): void 
    {
        this.traitsFormArray.push(
            this.createTraitFormGroup()
        );
    }

    removeTrait(traitIndex: number): void 
    {
        this.traitsFormArray.removeAt(traitIndex);
    }

    addAction(): void 
    {
        this.actionsFormArray.push(
            this.createActionFormGroup()
        );
    }

    removeAction(actionIndex: number): void 
    {
        this.actionsFormArray.removeAt(actionIndex);
    }

    addLegendaryAction(): void 
    {
        this.legendaryActionsFormArray.push(
            this.createLegendaryActionFormGroup()
        );
    }

    removeLegendaryAction(legendaryActionIndex: number): void 
    {
        this.legendaryActionsFormArray.removeAt(legendaryActionIndex);
    }

    clearAllLegendaryActions(): void
    {
        while (this.legendaryActionsFormArray.length > 0) 
        {
            this.legendaryActionsFormArray.removeAt(0);
        }
    }

    private checkEditMode(): void 
    {
        const idParam = this.route.snapshot.paramMap.get('id');
        
        if (idParam) 
        {
            this.isEditMode = true;
            this.monsterId = idParam;
            this.loadMonsterForEdit(idParam);
        }
    }

    private loadMonsterForEdit(monsterId: string): void 
    {
        this.isLoading = true;
        
        while (this.traitsFormArray.length > 0) 
        {
            this.traitsFormArray.removeAt(0);
        }
        
        while (this.actionsFormArray.length > 0) 
        {
            this.actionsFormArray.removeAt(0);
        }
        
        while (this.legendaryActionsFormArray.length > 0) 
        {
            this.legendaryActionsFormArray.removeAt(0);
        }
        
        this.npcService.getNpcById(monsterId).subscribe(
        {
            next: (monster) => 
            {
                this.populateForm(monster);
                this.isLoading = false;
            },
            error: (error) => 
            {
                console.error('Error loading monster:', error);
                this.errorMessage = 'Failed to load monster data';
                this.isLoading = false;
            }
        });
    }

    private populateForm(monster: any): void 
    {
        this.monsterForm.patchValue(
            {
                name: monster.name,
                species: monster.species,
                creatureType: monster.creatureType,
                alignment: monster.alignment,
                size: monster.size,
                challengeRating: monster.challengeRating,
                experiencePoints: monster.experiencePoints,
                armorClass: monster.armorClass,
                armorClassNote: monster.armorClassNote,
                hitPoints: monster.hitPoints,
                hitpointDice: monster.hitpointDice,
                proficiencyBonus: monster.proficiencyBonus,
                passivePerception: monster.passivePerception,
                passiveInvestigation: monster.passiveInvestigation,
                passiveInsight: monster.passiveInsight,
                strength: monster.attributes?.strength || 10,
                dexterity: monster.attributes?.dexterity || 10,
                constitution: monster.attributes?.constitution || 10,
                intelligence: monster.attributes?.intelligence || 10,
                wisdom: monster.attributes?.wisdom || 10,
                charisma: monster.attributes?.charisma || 10,
                hasLegendaryActions: monster.hasLegendaryActions || false,
                legendaryActionCount: monster.LegendaryCount || 3
            }
        );

        if (monster.traits && monster.traits.length > 0) 
        {
            monster.traits.forEach(
                (trait: any) => 
                {
                    const traitGroup = this.createTraitFormGroup();
                    traitGroup.patchValue(
                        {
                            traitTitle: trait.traitTitle,
                            traitDescription: trait.traitDescription
                        }
                    );
                    this.traitsFormArray.push(traitGroup);
                }
            );
        }

        if (monster.actions && monster.actions.length > 0) 
        {
            monster.actions.forEach(
                (action: any) => 
                {
                    const actionGroup = this.createActionFormGroup();
                    actionGroup.patchValue(
                        {
                            actionName: action.actionName,
                            actionDescription: action.actionDescription,
                            actionType: action.actionType,
                            attackType: action.attackType,
                            attackBonus: action.attackBonus,
                            damageDice: action.damageDice,
                            damageType: action.damageType
                        }
                    );
                    this.actionsFormArray.push(actionGroup);
                }
            );
        }

        if (monster.legendaryActions && monster.legendaryActions.length > 0) 
        {
            monster.legendaryActions.forEach(
                (legendaryAction: any) => 
                {
                    const legendaryActionGroup = this.createLegendaryActionFormGroup();
                    legendaryActionGroup.patchValue(
                        {
                            actionName: legendaryAction.actionName,
                            actionDescription: legendaryAction.actionDescription,
                            cost: legendaryAction.cost
                        }
                    );
                    this.legendaryActionsFormArray.push(legendaryActionGroup);
                }
            );
        }
    }

    onSubmit(): void 
    {
        if (this.monsterForm.invalid) 
        {
            this.markFormGroupTouched(this.monsterForm);
            return;
        }

        this.isLoading = true;
        const formValue = this.monsterForm.value;

        const monsterData = this.buildMonsterData(formValue);

        if (this.isEditMode && this.monsterId) 
        {
            this.updateMonster(this.monsterId, monsterData);
        } 
        else 
        {
            this.createMonster(monsterData);
        }
    }

    private buildMonsterData(formValue: any): any 
    {
        const abilityModifier = (score: number) => Math.floor((score - 10) / 2);

        const monsterData = {
            name: formValue.name,
            species: formValue.species,
            creatureType: formValue.creatureType,
            alignment: formValue.alignment,
            size: formValue.size,
            challengeRating: formValue.challengeRating,
            experiencePoints: formValue.experiencePoints,
            armorClass: formValue.armorClass,
            armorClassNote: formValue.armorClassNote,
            hitPoints: formValue.hitPoints,
            hitpointDice: formValue.hitpointDice,
            proficiencyBonus: formValue.proficiencyBonus,
            passivePerception: formValue.passivePerception,
            passiveInvestigation: formValue.passiveInvestigation,
            passiveInsight: formValue.passiveInsight,
            DamageResistances: [],
            DamageImmunities: [],
            DamageVulnerabilities: [],
            ConditionImmunities: [],
            isSpellcaster: false,
            hasLegendaryActions: formValue.hasLegendaryActions,
            LegendaryCount: formValue.legendaryActionCount,
            createdByUserId: '00000000-0000-0000-0000-000000000000',
            attributes: {
                strength: formValue.strength,
                strength_modifier: abilityModifier(formValue.strength),
                strength_save: abilityModifier(formValue.strength),
                strength_save_proficiency: 'Untrained',
                dexterity: formValue.dexterity,
                dexterity_modifier: abilityModifier(formValue.dexterity),
                dexterity_save: abilityModifier(formValue.dexterity),
                dexterity_save_proficiency: 'Untrained',
                constitution: formValue.constitution,
                constitution_modifier: abilityModifier(formValue.constitution),
                constitution_save: abilityModifier(formValue.constitution),
                constitution_save_proficiency: 'Untrained',
                intelligence: formValue.intelligence,
                intelligence_modifier: abilityModifier(formValue.intelligence),
                intelligence_save: abilityModifier(formValue.intelligence),
                intelligence_save_proficiency: 'Untrained',
                wisdom: formValue.wisdom,
                wisdom_modifier: abilityModifier(formValue.wisdom),
                wisdom_save: abilityModifier(formValue.wisdom),
                wisdom_save_proficiency: 'Untrained',
                charisma: formValue.charisma,
                charisma_modifier: abilityModifier(formValue.charisma),
                charisma_save: abilityModifier(formValue.charisma),
                charisma_save_proficiency: 'Untrained'
            },
            speed: {
                units: 'ft',
                walk: 30,
                walkType: 'Walk',
                fly: 0,
                flyType: 'Fly',
                swim: 0,
                swimType: 'Swim',
                burrow: 0,
                burrowType: 'Burrow',
                climb: 0,
                climbType: 'Climb'
            },
            skills: {},
            senses: [],
            traits: formValue.traits || [],
            actions: formValue.actions || [],
            spells: [],
            legendaryActions: formValue.legendaryActions || []
        };
        
        return monsterData;
    }

    private createMonster(monsterData: any): void 
    {
        this.npcService.createNpc(monsterData).subscribe(
        {
            next: (createdMonster) => 
            {
                this.router.navigate(['/monster', createdMonster.id]);
            },
            error: (error) => 
            {
                console.error('Error creating monster:', error);
                this.errorMessage = 'Failed to create monster';
                this.isLoading = false;
            }
        });
    }

    private updateMonster(monsterId: string, monsterData: any): void 
    {
        this.npcService.updateNpc(monsterId, monsterData).subscribe(
        {
            next: (updatedMonster) => 
            {
                this.router.navigate(['/monster', updatedMonster.id]);
            },
            error: (error) => 
            {
                console.error('Error updating monster:', error);
                this.errorMessage = 'Failed to update monster';
                this.isLoading = false;
            }
        });
    }

    private markFormGroupTouched(formGroup: FormGroup): void 
    {
        Object.keys(formGroup.controls).forEach(key => 
        {
            const control = formGroup.get(key);
            control?.markAsTouched();
        });
    }

    onCancel(): void 
    {
        this.router.navigate(['/monster-list']);
    }
}