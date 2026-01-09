import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Senses, Units } from '../../../models/npc.enums';

@Component
(
    {
        selector: 'app-senses-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Senses</h2>
                
                <div class="senses-list" [formGroup]="parentFormGroup">
                    <div formArrayName="senses">
                        <div 
                            *ngFor="let senseControl of sensesFormArray.controls; let senseIndex = index" 
                            [formGroupName]="senseIndex"
                            class="sense-item">
                            
                            <div class="sense-header">
                                <h3 class="sense-number">Sense {{ senseIndex + 1 }}</h3>
                                <button 
                                    type="button" 
                                    class="btn-remove-sense" 
                                    (click)="removeSense(senseIndex)">
                                    Remove
                                </button>
                            </div>

                            <div class="form-row">
                                <div class="form-field">
                                    <label [for]="'senseType' + senseIndex">Sense Type *</label>
                                    <select 
                                        [id]="'senseType' + senseIndex" 
                                        formControlName="type">
                                        <option *ngFor="let senseType of availableSenses" [value]="senseType">
                                            {{ senseType }}
                                        </option>
                                        <option value="Custom">Custom (enter below)</option>
                                    </select>
                                </div>

                                <div class="form-field" *ngIf="isCustomSenseType(senseIndex)">
                                    <label [for]="'customSenseType' + senseIndex">Custom Sense Name</label>
                                    <input 
                                        type="text" 
                                        [id]="'customSenseType' + senseIndex" 
                                        formControlName="customType"
                                        placeholder="e.g. Keen Smell">
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-field">
                                    <label [for]="'senseRange' + senseIndex">Range *</label>
                                    <input 
                                        type="number" 
                                        [id]="'senseRange' + senseIndex" 
                                        formControlName="range"
                                        min="0"
                                        placeholder="60">
                                </div>

                                <div class="form-field">
                                    <label [for]="'senseUnit' + senseIndex">Unit *</label>
                                    <select 
                                        [id]="'senseUnit' + senseIndex" 
                                        formControlName="unit">
                                        <option *ngFor="let unit of availableUnits" [value]="unit">
                                            {{ unit }}
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="empty-state" *ngIf="sensesFormArray.length === 0">
                            <p>No special senses added yet. Click "Add Sense" to give your monster enhanced perception!</p>
                        </div>
                    </div>
                </div>

                <button type="button" class="btn-add-sense" (click)="addSense()">
                    + Add Sense
                </button>
            </div>
        `,
        styles: [`
            .sense-item 
            {
                background: #f8f9fa;
                border: 2px solid #dee2e6;
                border-radius: 8px;
                padding: 1.5rem;
                margin-bottom: 1rem;
            }

            .sense-header 
            {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
            }

            .sense-number 
            {
                font-size: 1.1rem;
                font-weight: 700;
                color: #58180d;
                margin: 0;
            }

            .btn-remove-sense 
            {
                padding: 0.5rem 1rem;
                background: #c0392b;
                color: white;
                border: none;
                border-radius: 6px;
                font-size: 0.9rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .btn-remove-sense:hover 
            {
                background: #e74c3c;
                transform: translateY(-1px);
            }

            .btn-add-sense 
            {
                width: 100%;
                padding: 1rem;
                background: #58180d;
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .btn-add-sense:hover 
            {
                background: #7a1f11;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(88, 24, 13, 0.3);
            }
        `],
        standalone: true
    }
)
export class SensesFormComponent 
{
    @Input() parentFormGroup!: FormGroup;

    availableSenses = Object.values(Senses);
    availableUnits = Object.values(Units);

    constructor
    (
        private formBuilder: FormBuilder
    ) {}

    get sensesFormArray(): FormArray 
    {
        return this.parentFormGroup.get('senses') as FormArray;
    }

    addSense(): void 
    {
        const newSenseFormGroup = this.formBuilder.group
        (
            {
                type: [Senses.DARKVISION, Validators.required],
                customType: [''],
                range: [60, [Validators.required, Validators.min(0)]],
                unit: [Units.FT, Validators.required]
            }
        );
        
        this.sensesFormArray.push(newSenseFormGroup);
    }

    removeSense
    (
        senseIndex: number
    ): void 
    {
        this.sensesFormArray.removeAt(senseIndex);
    }

    isCustomSenseType
    (
        senseIndex: number
    ): boolean 
    {
        const senseFormGroup = this.sensesFormArray.at(senseIndex) as FormGroup;
        const selectedSenseType = senseFormGroup.get('type')?.value;
        return selectedSenseType === 'Custom';
    }
}