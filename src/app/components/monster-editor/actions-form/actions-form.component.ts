import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActionTypes, AttackTypes, DamageType } from '../../../models/npc.enums';

@Component
(
    {
        selector: 'app-actions-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Actions</h2>
                
                <div class="actions-list" [formGroup]="parentFormGroup">
                    <div formArrayName="actions">
                        <div 
                            *ngFor="let action of actionsFormArray.controls; let actionIndex = index" 
                            [formGroupName]="actionIndex"
                            class="action-item"
                        >
                            <div class="action-header">
                                <h3 class="action-number">Action {{ actionIndex + 1 }}</h3>
                                <button 
                                    type="button" 
                                    class="btn-remove-action" 
                                    (click)="removeAction(actionIndex)"
                                >
                                    Remove
                                </button>
                            </div>

                            <div class="form-row">
                                <div class="form-field">
                                    <label [for]="'actionName' + actionIndex">Action Name *</label>
                                    <input 
                                        type="text" 
                                        [id]="'actionName' + actionIndex" 
                                        formControlName="actionName"
                                        placeholder="e.g. Bite, Claw, Multiattack"
                                    >
                                </div>

                                <div class="form-field">
                                    <label [for]="'actionType' + actionIndex">Action Type *</label>
                                    <select [id]="'actionType' + actionIndex" formControlName="actionType">
                                        <option *ngFor="let type of actionTypes" [value]="type">{{ type }}</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-field">
                                <label [for]="'actionDescription' + actionIndex">Action Description *</label>
                                <textarea 
                                    [id]="'actionDescription' + actionIndex" 
                                    formControlName="actionDescription"
                                    rows="3"
                                    placeholder="e.g. Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) piercing damage."
                                ></textarea>
                            </div>

                            <div class="form-row">
                                <div class="form-field">
                                    <label [for]="'attackType' + actionIndex">Attack Type</label>
                                    <select [id]="'attackType' + actionIndex" formControlName="attackType">
                                        <option [value]="null">None</option>
                                        <option *ngFor="let type of attackTypes" [value]="type">{{ type }}</option>
                                    </select>
                                </div>

                                <div class="form-field">
                                    <label [for]="'attackBonus' + actionIndex">Attack Bonus</label>
                                    <input 
                                        type="number" 
                                        [id]="'attackBonus' + actionIndex" 
                                        formControlName="attackBonus"
                                        placeholder="e.g. 5"
                                    >
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-field">
                                    <label [for]="'damageDice' + actionIndex">Damage Dice</label>
                                    <input 
                                        type="text" 
                                        [id]="'damageDice' + actionIndex" 
                                        formControlName="damageDice"
                                        placeholder="e.g. 1d8+3 or 2d6+2"
                                    >
                                </div>

                                <div class="form-field">
                                    <label [for]="'damageType' + actionIndex">Damage Type</label>
                                    <select [id]="'damageType' + actionIndex" formControlName="damageType">
                                        <option [value]="null">None</option>
                                        <option *ngFor="let type of damageTypes" [value]="type">{{ type }}</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="empty-state" *ngIf="actionsFormArray.length === 0">
                            <p>No actions added yet. Click "Add Action" to give your monster combat abilities!</p>
                        </div>
                    </div>
                </div>

                <button type="button" class="btn-add-action" (click)="addAction()">
                    + Add Action
                </button>
            </div>
        `,
        standalone: true
    }
)
export class ActionsFormComponent 
{
    @Input() parentFormGroup!: FormGroup;

    actionTypes = Object.values(ActionTypes);
    attackTypes = Object.values(AttackTypes);
    damageTypes = Object.values(DamageType);

    constructor
    (
        private formBuilder: FormBuilder
    ) {}

    get actionsFormArray(): FormArray 
    {
        return this.parentFormGroup.get('actions') as FormArray;
    }

    addAction(): void 
    {
        const newActionFormGroup = this.formBuilder.group
        (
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
        this.actionsFormArray.push(newActionFormGroup);
    }

    removeAction
    (
        actionIndex: number
    ): void 
    {
        this.actionsFormArray.removeAt(actionIndex);
    }
}