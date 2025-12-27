import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component
(
    {
        selector: 'app-traits-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Traits & Special Abilities</h2>
                
                <div class="traits-list" [formGroup]="parentFormGroup">
                    <div formArrayName="traits">
                        <div 
                            *ngFor="let trait of traitsFormArray.controls; let traitIndex = index" 
                            [formGroupName]="traitIndex"
                            class="trait-item"
                        >
                            <div class="trait-header">
                                <h3 class="trait-number">Trait {{ traitIndex + 1 }}</h3>
                                <button 
                                    type="button" 
                                    class="btn-remove-trait" 
                                    (click)="removeTrait(traitIndex)"
                                >
                                    Remove
                                </button>
                            </div>

                            <div class="form-field">
                                <label [for]="'traitTitle' + traitIndex">Trait Name *</label>
                                <input 
                                    type="text" 
                                    [id]="'traitTitle' + traitIndex" 
                                    formControlName="traitTitle"
                                    placeholder="e.g. Pack Tactics"
                                >
                            </div>

                            <div class="form-field">
                                <label [for]="'traitDescription' + traitIndex">Trait Description *</label>
                                <textarea 
                                    [id]="'traitDescription' + traitIndex" 
                                    formControlName="traitDescription"
                                    rows="3"
                                    placeholder="e.g. The creature has advantage on attack rolls against a creature if..."
                                ></textarea>
                            </div>
                        </div>

                        <div class="empty-state" *ngIf="traitsFormArray.length === 0">
                            <p>No traits added yet. Click "Add Trait" to give your monster special abilities!</p>
                        </div>
                    </div>
                </div>

                <button type="button" class="btn-add-trait" (click)="addTrait()">
                    + Add Trait
                </button>
            </div>
        `,
        standalone: true
    }
)
export class TraitsFormComponent 
{
    @Input() parentFormGroup!: FormGroup;

    constructor
    (
        private formBuilder: FormBuilder
    ) 
    {
    }

    get traitsFormArray(): FormArray 
    {
        return this.parentFormGroup.get('traits') as FormArray;
    }

    addTrait(): void 
    {
        const newTraitFormGroup = this.formBuilder.group
        (
            {
                traitTitle: ['', Validators.required],
                traitDescription: ['', Validators.required]
            }
        );
        
        this.traitsFormArray.push(newTraitFormGroup);
    }

    removeTrait
    (
        traitIndex: number
    ): void 
    {
        this.traitsFormArray.removeAt(traitIndex);
    }
}