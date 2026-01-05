import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { NPCType, Alignment, Size } from '../models/npc.enums';

@Injectable
(
    {
        providedIn: 'root'
    }
)
export class MonsterFormBuilderService 
{
    constructor
    (
        private formBuilder: FormBuilder
    ) {}

    createMonsterForm(): FormGroup 
    {
        return this.formBuilder.group
        (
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
                public: [true],
                traits: this.formBuilder.array([]),
                actions: this.formBuilder.array([]),
                hasLegendaryActions: [false],
                legendaryActionCount: [3, [Validators.min(1), Validators.max(10)]],
                legendaryActions: this.formBuilder.array([])
            }
        );
    }

    createTraitFormGroup
    (
        traitTitle: string = '',
        traitDescription: string = ''
    ): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                traitTitle: [traitTitle, Validators.required],
                traitDescription: [traitDescription, Validators.required]
            }
        );
    }

    createActionFormGroup
    (
        actionData?: any
    ): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                actionName: [actionData?.actionName || '', Validators.required],
                actionDescription: [actionData?.actionDescription || '', Validators.required],
                actionType: [actionData?.actionType || 'Action', Validators.required],
                attackType: [actionData?.attackType || null],
                attackBonus: [actionData?.attackBonus || null],
                damageDice: [actionData?.damageDice || ''],
                damageType: [actionData?.damageType || null]
            }
        );
    }

    createLegendaryActionFormGroup
    (
        legendaryActionData?: any
    ): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                actionName: [legendaryActionData?.actionName || 'New Legendary Action', Validators.required],
                actionDescription: [legendaryActionData?.actionDescription || 'Describe the legendary action here.', Validators.required],
                cost: [legendaryActionData?.cost || 1, [Validators.required, Validators.min(1), Validators.max(3)]]
            }
        );
    }

    clearFormArray
    (
        formArray: FormArray
    ): void 
    {
        while (formArray.length > 0) 
        {
            formArray.removeAt(0);
        }
    }
}