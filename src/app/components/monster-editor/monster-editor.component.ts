import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NpcService } from '../../services/npc.service';
import { NPCType, Alignment, Size } from '../../models/npc.enums';
import { TraitsFormComponent } from './traits-form/traits-form.component';
import { ActionsFormComponent } from './actions-form/actions-form.component';
import { LegendaryActionsFormComponent } from './legendary-actions-form/legendary-actions-form.component';
import { MonsterFormBuilderService } from '../../services/monster-form-builder.service';
import { MonsterDataMapperService } from '../../services/monster-data-mapper.service';
import { HeaderComponent } from '../header/header.component';

@Component
(
    {
        selector: 'app-monster-editor',
        imports: 
        [
            CommonModule, 
            ReactiveFormsModule,
            TraitsFormComponent,
            ActionsFormComponent,
            LegendaryActionsFormComponent,
            HeaderComponent
        ],
        templateUrl: './monster-editor.component.html',
        styleUrl: './monster-editor.component.scss'
    }
)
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

    constructor
    (
        private formBuilderService: MonsterFormBuilderService,
        private dataMapperService: MonsterDataMapperService,
        private npcService: NpcService,
        private route: ActivatedRoute,
        private router: Router
    ) {}

    ngOnInit(): void 
    {
        this.initializeForm();
        this.checkEditMode();
    }

    private initializeForm(): void 
    {
        this.monsterForm = this.formBuilderService.createMonsterForm();
        this.setupLegendaryActionsListener();
    }

    private setupLegendaryActionsListener(): void
    {
        const hasLegendaryActionsControl = this.monsterForm.get('hasLegendaryActions');
        
        hasLegendaryActionsControl?.valueChanges.subscribe
        (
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

    clearAllLegendaryActions(): void
    {
        this.formBuilderService.clearFormArray(this.legendaryActionsFormArray);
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
        else
        {
            this.isLoading = false;
        }
    }

    private loadMonsterForEdit
    (
        monsterId: string
    ): void 
    {
        this.isLoading = true;
        
        this.formBuilderService.clearFormArray(this.traitsFormArray);
        this.formBuilderService.clearFormArray(this.actionsFormArray);
        this.formBuilderService.clearFormArray(this.legendaryActionsFormArray);
        
        this.npcService.getNpcById(monsterId).subscribe
        (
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
            }
        );
    }

    private populateForm
    (
        monster: any
    ): void 
    {
        const basicValues = this.dataMapperService.mapMonsterToFormBasicValues(monster);
        this.monsterForm.patchValue(basicValues);

        this.populateTraits(monster.traits);
        this.populateActions(monster.actions);
        this.populateLegendaryActions(monster.legendaryActions);
    }

    private populateTraits
    (
        traits: any[]
    ): void 
    {
        if (!traits || traits.length === 0) return;

        traits.forEach
        (
            (trait: any) => 
            {
                const traitGroup = this.formBuilderService.createTraitFormGroup
                (
                    trait.traitTitle,
                    trait.traitDescription
                );
                this.traitsFormArray.push(traitGroup);
            }
        );
    }

    private populateActions
    (
        actions: any[]
    ): void 
    {
        if (!actions || actions.length === 0) return;

        actions.forEach
        (
            (action: any) => 
            {
                const actionGroup = this.formBuilderService.createActionFormGroup(action);
                this.actionsFormArray.push(actionGroup);
            }
        );
    }

    private populateLegendaryActions
    (
        legendaryActions: any[]
    ): void 
    {
        if (!legendaryActions || legendaryActions.length === 0) return;

        legendaryActions.forEach
        (
            (legendaryAction: any) => 
            {
                const legendaryActionGroup = this.formBuilderService.createLegendaryActionFormGroup(legendaryAction);
                this.legendaryActionsFormArray.push(legendaryActionGroup);
            }
        );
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
        const monsterData = this.dataMapperService.mapFormToMonsterData(formValue);

        if (this.isEditMode && this.monsterId) 
        {
            this.updateMonster(this.monsterId, monsterData);
        } 
        else 
        {
            this.createMonster(monsterData);
        }
    }

    private createMonster
    (
        monsterData: any
    ): void 
    {
        this.npcService.createNpc(monsterData).subscribe
        (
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
            }
        );
    }

    private updateMonster
    (
        monsterId: string, 
        monsterData: any
    ): void 
    {
        this.npcService.updateNpc(monsterId, monsterData).subscribe
        (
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
            }
        );
    }

    private markFormGroupTouched
    (
        formGroup: FormGroup
    ): void 
    {
        Object.keys(formGroup.controls).forEach
        (
            key => 
            {
                const control = formGroup.get(key);
                control?.markAsTouched();
            }
        );
    }

    onCancel(): void 
    {
        this.router.navigate(['/monster-list']);
    }
}