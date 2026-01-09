import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Attributes, ProficiencyLevel } from '../../../models/npc.enums';

interface SkillDefinition 
{
    name: string;
    formControlName: string;
    defaultAttribute: Attributes;
    attributeControlName: string;
    proficiencyControlName: string;
}

@Component
(
    {
        selector: 'app-skills-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Skills</h2>
                
                <div class="skills-form-container" [formGroup]="parentFormGroup">
                    <div formGroupName="skills">
                        
                        <div class="skills-grid">
                            <div 
                                class="skill-row" 
                                *ngFor="let skillDefinition of allSkillDefinitions">
                                
                                <div class="skill-name-column">
                                    <span class="skill-label">{{ skillDefinition.name }}</span>
                                </div>

                                <div class="skill-bonus-column">
                                    <input 
                                        type="number" 
                                        [id]="skillDefinition.formControlName" 
                                        [formControlName]="skillDefinition.formControlName"
                                        class="skill-bonus-input"
                                        [placeholder]="getSkillPlaceholder(skillDefinition)">
                                </div>

                                <div class="skill-attribute-column">
                                    <select 
                                        [id]="skillDefinition.attributeControlName"
                                        [formControlName]="skillDefinition.attributeControlName"
                                        class="skill-attribute-select">
                                        <option *ngFor="let attribute of availableAttributes" [value]="attribute">
                                            {{ getAttributeShortName(attribute) }}
                                        </option>
                                    </select>
                                </div>

                                <div class="skill-proficiency-column">
                                    <select 
                                        [id]="skillDefinition.proficiencyControlName"
                                        [formControlName]="skillDefinition.proficiencyControlName"
                                        class="skill-proficiency-select">
                                        <option *ngFor="let proficiencyLevel of availableProficiencyLevels" [value]="proficiencyLevel">
                                            {{ getProficiencyShortName(proficiencyLevel) }}
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="skills-legend">
                            <p><strong>Column explanations:</strong></p>
                            <ul>
                                <li><strong>Bonus:</strong> Final skill modifier (usually Ability Modifier + Proficiency)</li>
                                <li><strong>Attribute:</strong> Which ability score this skill uses</li>
                                <li><strong>Prof:</strong> Proficiency level (Untr = Untrained, Half = Half Prof, Prof = Proficient, Exp = Expert)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `,
        styles: [`
            .skills-form-container 
            {
                margin-top: 1rem;
            }

            .skills-grid 
            {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                margin-top: 1rem;
            }

            .skill-row 
            {
                display: grid;
                grid-template-columns: 2fr 1fr 1fr 1.5fr;
                gap: 1rem;
                align-items: center;
                padding: 0.75rem;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 8px;
                border: 2px solid #dee2e6;
                transition: all 0.3s ease;
            }

            .skill-row:hover 
            {
                background: rgba(255, 255, 255, 0.8);
                border-color: #58180d;
            }

            .skill-name-column 
            {
                display: flex;
                align-items: center;
            }

            .skill-label 
            {
                font-weight: 600;
                color: #58180d;
                font-size: 0.95rem;
            }

            .skill-bonus-column,
            .skill-attribute-column,
            .skill-proficiency-column 
            {
                display: flex;
                align-items: center;
            }

            .skill-bonus-input 
            {
                width: 100%;
                text-align: center;
                font-weight: 600;
                padding: 0.5rem;
                border: 2px solid #dee2e6;
                border-radius: 6px;
                font-size: 1rem;
                transition: all 0.3s ease;
            }

            .skill-bonus-input:focus 
            {
                outline: none;
                border-color: #58180d;
                box-shadow: 0 0 0 3px rgba(88, 24, 13, 0.1);
            }

            .skill-attribute-select,
            .skill-proficiency-select 
            {
                width: 100%;
                padding: 0.5rem;
                border: 2px solid #dee2e6;
                border-radius: 6px;
                font-size: 0.9rem;
                font-weight: 600;
                transition: all 0.3s ease;
            }

            .skill-attribute-select:focus,
            .skill-proficiency-select:focus 
            {
                outline: none;
                border-color: #58180d;
                box-shadow: 0 0 0 3px rgba(88, 24, 13, 0.1);
            }

            .skills-legend 
            {
                margin-top: 2rem;
                padding: 1.5rem;
                background: rgba(88, 24, 13, 0.05);
                border-left: 4px solid #58180d;
                border-radius: 4px;
            }

            .skills-legend p 
            {
                margin: 0 0 0.5rem 0;
                color: #58180d;
                font-weight: 700;
            }

            .skills-legend ul 
            {
                margin: 0.5rem 0 0 0;
                padding-left: 1.5rem;
            }

            .skills-legend li 
            {
                color: #5a6c7d;
                line-height: 1.8;
                font-size: 0.9rem;
            }

            @media (max-width: 768px) 
            {
                .skill-row 
                {
                    grid-template-columns: 1fr;
                    gap: 0.5rem;
                }

                .skill-name-column 
                {
                    font-size: 1rem;
                    font-weight: 700;
                }
            }
        `],
        standalone: true
    }
)
export class SkillsFormComponent implements OnInit 
{
    @Input() parentFormGroup!: FormGroup;

    availableAttributes = Object.values(Attributes);
    availableProficiencyLevels = Object.values(ProficiencyLevel);

    allSkillDefinitions: SkillDefinition[] = 
    [
        {
            name: 'Athletics',
            formControlName: 'athletics',
            defaultAttribute: Attributes.STRENGTH,
            attributeControlName: 'athleticsAttribute',
            proficiencyControlName: 'athleticsProficiencie'
        },
        {
            name: 'Acrobatics',
            formControlName: 'acrobatics',
            defaultAttribute: Attributes.DEXTERITY,
            attributeControlName: 'acrobaticsAttribute',
            proficiencyControlName: 'acrobaticsProficiencie'
        },
        {
            name: 'Sleight of Hand',
            formControlName: 'sleightOfHand',
            defaultAttribute: Attributes.DEXTERITY,
            attributeControlName: 'sleightOfHandAttribute',
            proficiencyControlName: 'sleightOfHandProficiencie'
        },
        {
            name: 'Arcana',
            formControlName: 'arcana',
            defaultAttribute: Attributes.INTELLIGENCE,
            attributeControlName: 'arcanaAttribute',
            proficiencyControlName: 'arcanaProficiencie'
        },
        {
            name: 'History',
            formControlName: 'history',
            defaultAttribute: Attributes.INTELLIGENCE,
            attributeControlName: 'historyAttribute',
            proficiencyControlName: 'historyProficiencie'
        },
        {
            name: 'Investigation',
            formControlName: 'investigation',
            defaultAttribute: Attributes.INTELLIGENCE,
            attributeControlName: 'investigationAttribute',
            proficiencyControlName: 'investigationProficiencie'
        },
        {
            name: 'Nature',
            formControlName: 'nature',
            defaultAttribute: Attributes.INTELLIGENCE,
            attributeControlName: 'natureAttribute',
            proficiencyControlName: 'natureProficiencie'
        },
        {
            name: 'Religion',
            formControlName: 'religion',
            defaultAttribute: Attributes.INTELLIGENCE,
            attributeControlName: 'religionAttribute',
            proficiencyControlName: 'religionProficiencie'
        },
        {
            name: 'Animal Handling',
            formControlName: 'animalHandling',
            defaultAttribute: Attributes.WISDOM,
            attributeControlName: 'animalHandlingAttribute',
            proficiencyControlName: 'animalHandlingProficiencie'
        },
        {
            name: 'Insight',
            formControlName: 'insight',
            defaultAttribute: Attributes.WISDOM,
            attributeControlName: 'insightAttribute',
            proficiencyControlName: 'insightProficiencie'
        },
        {
            name: 'Medicine',
            formControlName: 'medicine',
            defaultAttribute: Attributes.WISDOM,
            attributeControlName: 'medicineAttribute',
            proficiencyControlName: 'medicineProficiencie'
        },
        {
            name: 'Perception',
            formControlName: 'perception',
            defaultAttribute: Attributes.WISDOM,
            attributeControlName: 'perceptionAttribute',
            proficiencyControlName: 'perceptionProficiencie'
        },
        {
            name: 'Survival',
            formControlName: 'survival',
            defaultAttribute: Attributes.WISDOM,
            attributeControlName: 'survivalAttribute',
            proficiencyControlName: 'survivalProficiencie'
        },
        {
            name: 'Deception',
            formControlName: 'deception',
            defaultAttribute: Attributes.CHARISMA,
            attributeControlName: 'deceptionAttribute',
            proficiencyControlName: 'deceptionProficiencie'
        },
        {
            name: 'Intimidation',
            formControlName: 'intimidation',
            defaultAttribute: Attributes.CHARISMA,
            attributeControlName: 'intimidationAttribute',
            proficiencyControlName: 'intimidationProficiencie'
        },
        {
            name: 'Performance',
            formControlName: 'performance',
            defaultAttribute: Attributes.CHARISMA,
            attributeControlName: 'performanceAttribute',
            proficiencyControlName: 'performanceProficiencie'
        },
        {
            name: 'Persuasion',
            formControlName: 'persuasion',
            defaultAttribute: Attributes.CHARISMA,
            attributeControlName: 'persuasionAttribute',
            proficiencyControlName: 'persuasionProficiencie'
        }
    ];

    ngOnInit(): void 
    {}

    getAttributeShortName
    (
        attributeName: Attributes
    ): string 
    {
        const attributeShortNameMap: { [key in Attributes]: string } = 
        {
            [Attributes.STRENGTH]: 'STR',
            [Attributes.DEXTERITY]: 'DEX',
            [Attributes.CONSTITUTION]: 'CON',
            [Attributes.INTELLIGENCE]: 'INT',
            [Attributes.WISDOM]: 'WIS',
            [Attributes.CHARISMA]: 'CHA'
        };
        
        return attributeShortNameMap[attributeName];
    }

    getProficiencyShortName
    (
        proficiencyLevel: ProficiencyLevel
    ): string 
    {
        const proficiencyShortNameMap: { [key in ProficiencyLevel]: string } = 
        {
            [ProficiencyLevel.UNTRAINED]: 'Untr',
            [ProficiencyLevel.HALF_PROFICIENT]: 'Half',
            [ProficiencyLevel.PROFICIENT]: 'Prof',
            [ProficiencyLevel.EXPERT]: 'Exp'
        };
        
        return proficiencyShortNameMap[proficiencyLevel];
    }

    getSkillPlaceholder
    (
        skillDefinition: SkillDefinition
    ): string 
    {
        return '+0';
    }
}