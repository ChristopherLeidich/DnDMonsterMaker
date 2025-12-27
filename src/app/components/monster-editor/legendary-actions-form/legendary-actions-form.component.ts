import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component
(
    {
        selector: 'app-legendary-actions-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Legendary Actions</h2>
                
                <div class="legendary-toggle-row" [formGroup]="parentFormGroup">
                    <div class="checkbox-field">
                        <input 
                            type="checkbox" 
                            id="hasLegendaryActions" 
                            formControlName="hasLegendaryActions"
                        >
                        <label for="hasLegendaryActions">This creature has Legendary Actions</label>
                    </div>

                    <div class="form-field legendary-count-field" *ngIf="hasLegendaryActionsEnabled">
                        <label for="legendaryActionCount">Legendary Actions per Round</label>
                        <input 
                            type="number" 
                            id="legendaryActionCount" 
                            formControlName="legendaryActionCount"
                            min="1"
                            max="10"
                        >
                    </div>
                </div>

                <div class="legendary-actions-content" *ngIf="hasLegendaryActionsEnabled" [formGroup]="parentFormGroup">
                    <div class="legendary-actions-list">
                        <div formArrayName="legendaryActions">
                            <div 
                                *ngFor="let legendaryAction of legendaryActionsFormArray.controls; let legendaryIndex = index" 
                                [formGroupName]="legendaryIndex"
                                class="legendary-action-item"
                            >
                                <div class="legendary-action-header">
                                    <h3 class="legendary-action-number">Legendary Action {{ legendaryIndex + 1 }}</h3>
                                    <button 
                                        type="button" 
                                        class="btn-remove-legendary-action" 
                                        (click)="removeLegendaryAction(legendaryIndex)"
                                    >
                                        Remove
                                    </button>
                                </div>

                                <div class="form-row">
                                    <div class="form-field legendary-name-field">
                                        <label [for]="'legendaryActionName' + legendaryIndex">Action Name *</label>
                                        <input 
                                            type="text" 
                                            [id]="'legendaryActionName' + legendaryIndex" 
                                            formControlName="actionName"
                                            placeholder="e.g. Tail Attack"
                                        >
                                    </div>

                                    <div class="form-field legendary-cost-field">
                                        <label [for]="'legendaryActionCost' + legendaryIndex">Cost *</label>
                                        <select 
                                            [id]="'legendaryActionCost' + legendaryIndex" 
                                            formControlName="cost"
                                        >
                                            <option [value]="1">1 Action</option>
                                            <option [value]="2">2 Actions</option>
                                            <option [value]="3">3 Actions</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="form-field">
                                    <label [for]="'legendaryActionDescription' + legendaryIndex">Action Description *</label>
                                    <textarea 
                                        [id]="'legendaryActionDescription' + legendaryIndex" 
                                        formControlName="actionDescription"
                                        rows="3"
                                        placeholder="e.g. The dragon makes a tail attack."
                                    ></textarea>
                                </div>
                            </div>

                            <div class="empty-state" *ngIf="legendaryActionsFormArray.length === 0">
                                <p>No legendary actions added yet. Click "Add Legendary Action" to create powerful end-of-turn abilities!</p>
                            </div>
                        </div>
                    </div>

                    <button type="button" class="btn-add-legendary-action" (click)="addLegendaryAction()">
                        + Add Legendary Action
                    </button>
                </div>

                <div class="legendary-disabled-hint" *ngIf="!hasLegendaryActionsEnabled">
                    <p>Enable "This creature has Legendary Actions" above to add legendary actions.</p>
                </div>
            </div>
        `,
        standalone: true
    }
)
export class LegendaryActionsFormComponent 
{
    @Input() parentFormGroup!: FormGroup;

    constructor
    (
        private formBuilder: FormBuilder
    ) 
    {
    }

    get legendaryActionsFormArray(): FormArray 
    {
        return this.parentFormGroup.get('legendaryActions') as FormArray;
    }

    get hasLegendaryActionsEnabled(): boolean
    {
        return this.parentFormGroup.get('hasLegendaryActions')?.value === true;
    }

    addLegendaryAction(): void 
    {
        const newLegendaryActionFormGroup = this.formBuilder.group
        (
            {
                actionName: ['New Legendary Action', Validators.required],
                actionDescription: ['Describe the legendary action here.', Validators.required],
                cost: [1, [Validators.required, Validators.min(1), Validators.max(3)]]
            }
        );
        
        this.legendaryActionsFormArray.push(newLegendaryActionFormGroup);
    }

    removeLegendaryAction
    (
        legendaryIndex: number
    ): void 
    {
        this.legendaryActionsFormArray.removeAt(legendaryIndex);
    }
}