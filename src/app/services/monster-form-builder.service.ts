import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { NPCType, Alignment, Size, Attributes, ProficiencyLevel, Units, Senses } from '../models/npc.enums';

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
                
                speed: this.createSpeedFormGroup(),
                skills: this.createSkillsFormGroup(),
                senses: this.formBuilder.array([]),
                
                traits: this.formBuilder.array([]),
                actions: this.formBuilder.array([]),
                hasLegendaryActions: [false],
                legendaryActionCount: [3, [Validators.min(1), Validators.max(10)]],
                legendaryActions: this.formBuilder.array([])
            }
        );
    }

    createSpeedFormGroup(): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                units: [Units.FT],
                walk: [30, Validators.min(0)],
                fly: [0, Validators.min(0)],
                swim: [0, Validators.min(0)],
                burrow: [0, Validators.min(0)],
                climb: [0, Validators.min(0)]
            }
        );
    }

    createSkillsFormGroup(): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                athletics: [0],
                athleticsAttribute: [Attributes.STRENGTH],
                athleticsProficiencie: [ProficiencyLevel.UNTRAINED],
                
                acrobatics: [0],
                acrobaticsAttribute: [Attributes.DEXTERITY],
                acrobaticsProficiencie: [ProficiencyLevel.UNTRAINED],
                
                sleightOfHand: [0],
                sleightOfHandAttribute: [Attributes.DEXTERITY],
                sleightOfHandProficiencie: [ProficiencyLevel.UNTRAINED],
                
                arcana: [0],
                arcanaAttribute: [Attributes.INTELLIGENCE],
                arcanaProficiencie: [ProficiencyLevel.UNTRAINED],
                
                history: [0],
                historyAttribute: [Attributes.INTELLIGENCE],
                historyProficiencie: [ProficiencyLevel.UNTRAINED],
                
                investigation: [0],
                investigationAttribute: [Attributes.INTELLIGENCE],
                investigationProficiencie: [ProficiencyLevel.UNTRAINED],
                
                nature: [0],
                natureAttribute: [Attributes.INTELLIGENCE],
                natureProficiencie: [ProficiencyLevel.UNTRAINED],
                
                religion: [0],
                religionAttribute: [Attributes.INTELLIGENCE],
                religionProficiencie: [ProficiencyLevel.UNTRAINED],
                
                animalHandling: [0],
                animalHandlingAttribute: [Attributes.WISDOM],
                animalHandlingProficiencie: [ProficiencyLevel.UNTRAINED],
                
                insight: [0],
                insightAttribute: [Attributes.WISDOM],
                insightProficiencie: [ProficiencyLevel.UNTRAINED],
                
                medicine: [0],
                medicineAttribute: [Attributes.WISDOM],
                medicineProficiencie: [ProficiencyLevel.UNTRAINED],
                
                perception: [0],
                perceptionAttribute: [Attributes.WISDOM],
                perceptionProficiencie: [ProficiencyLevel.UNTRAINED],
                
                survival: [0],
                survivalAttribute: [Attributes.WISDOM],
                survivalProficiencie: [ProficiencyLevel.UNTRAINED],
                
                deception: [0],
                deceptionAttribute: [Attributes.CHARISMA],
                deceptionProficiencie: [ProficiencyLevel.UNTRAINED],
                
                intimidation: [0],
                intimidationAttribute: [Attributes.CHARISMA],
                intimidationProficiencie: [ProficiencyLevel.UNTRAINED],
                
                performance: [0],
                performanceAttribute: [Attributes.CHARISMA],
                performanceProficiencie: [ProficiencyLevel.UNTRAINED],
                
                persuasion: [0],
                persuasionAttribute: [Attributes.CHARISMA],
                persuasionProficiencie: [ProficiencyLevel.UNTRAINED]
            }
        );
    }

    createSenseFormGroup
    (
        senseData?: any
    ): FormGroup 
    {
        return this.formBuilder.group
        (
            {
                type: [senseData?.type || Senses.DARKVISION, Validators.required],
                customType: [senseData?.customType || ''],
                range: [senseData?.range || 60, [Validators.required, Validators.min(0)]],
                unit: [senseData?.unit || Units.FT, Validators.required]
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