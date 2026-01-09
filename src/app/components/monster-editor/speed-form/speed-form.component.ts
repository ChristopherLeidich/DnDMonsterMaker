import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Units } from '../../../models/npc.enums';

@Component
(
    {
        selector: 'app-speed-form',
        imports: [CommonModule, ReactiveFormsModule],
        styleUrls: ['../monster-editor.component.scss'],
        template: `
            <div class="form-section">
                <h2 class="section-title">Movement Speed</h2>
                
                <div class="speed-form-container" [formGroup]="parentFormGroup">
                    <div formGroupName="speed">
                        
                        <div class="form-field">
                            <label for="speedUnits">Units</label>
                            <select id="speedUnits" formControlName="units">
                                <option *ngFor="let unit of availableUnits" [value]="unit">{{ unit }}</option>
                            </select>
                        </div>

                        <div class="speed-types-grid">
                            <div class="speed-type-block">
                                <label for="walkSpeed">Walk Speed</label>
                                <input 
                                    type="number" 
                                    id="walkSpeed" 
                                    formControlName="walk"
                                    min="0"
                                    placeholder="30">
                            </div>

                            <div class="speed-type-block">
                                <label for="flySpeed">Fly Speed</label>
                                <input 
                                    type="number" 
                                    id="flySpeed" 
                                    formControlName="fly"
                                    min="0"
                                    placeholder="0">
                            </div>

                            <div class="speed-type-block">
                                <label for="swimSpeed">Swim Speed</label>
                                <input 
                                    type="number" 
                                    id="swimSpeed" 
                                    formControlName="swim"
                                    min="0"
                                    placeholder="0">
                            </div>

                            <div class="speed-type-block">
                                <label for="burrowSpeed">Burrow Speed</label>
                                <input 
                                    type="number" 
                                    id="burrowSpeed" 
                                    formControlName="burrow"
                                    min="0"
                                    placeholder="0">
                            </div>

                            <div class="speed-type-block">
                                <label for="climbSpeed">Climb Speed</label>
                                <input 
                                    type="number" 
                                    id="climbSpeed" 
                                    formControlName="climb"
                                    min="0"
                                    placeholder="0">
                            </div>
                        </div>

                        <div class="speed-hint">
                            <p>💡 Enter 0 for movement types the creature doesn't have. Most creatures have at least Walk speed.</p>
                        </div>
                    </div>
                </div>
            </div>
        `,
        styles: [`
            .speed-form-container 
            {
                margin-top: 1rem;
            }

            .speed-types-grid 
            {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 1.5rem;
                margin-top: 1.5rem;
            }

            .speed-type-block 
            {
                display: flex;
                flex-direction: column;
                background: rgba(255, 255, 255, 0.5);
                padding: 1rem;
                border-radius: 8px;
                border: 2px solid #dee2e6;
                transition: all 0.3s ease;
            }

            .speed-type-block:hover 
            {
                background: rgba(255, 255, 255, 0.8);
                border-color: #58180d;
            }

            .speed-type-block label 
            {
                font-weight: 700;
                color: #58180d;
                margin-bottom: 0.5rem;
                font-size: 0.9rem;
            }

            .speed-type-block input 
            {
                text-align: center;
                font-size: 1.1rem;
                font-weight: 600;
                color: #2c3e50;
            }

            .speed-hint 
            {
                margin-top: 1.5rem;
                padding: 1rem;
                background: rgba(88, 24, 13, 0.05);
                border-left: 4px solid #58180d;
                border-radius: 4px;
            }

            .speed-hint p 
            {
                margin: 0;
                color: #5a6c7d;
                font-size: 0.9rem;
                line-height: 1.5;
            }
        `],
        standalone: true
    }
)
export class SpeedFormComponent 
{
    @Input() parentFormGroup!: FormGroup;

    availableUnits = Object.values(Units);
}