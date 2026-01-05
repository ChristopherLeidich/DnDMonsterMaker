import { Injectable } from '@angular/core';

@Injectable
(
    {
        providedIn: 'root'
    }
)
export class MonsterDataMapperService 
{
    calculateAbilityModifier
    (
        abilityScore: number
    ): number 
    {
        return Math.floor((abilityScore - 10) / 2);
    }

    mapFormToMonsterData
    (
        formValue: any
    ): any 
    {
        const abilityModifier = this.calculateAbilityModifier.bind(this);

        return {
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
            public: formValue.public !== undefined ? formValue.public : true,
            createdByUserId: '00000000-0000-0000-0000-000000000000',
            attributes: this.buildAttributesObject(formValue, abilityModifier),
            speed: this.buildSpeedObject(),
            skills: {},
            senses: [],
            traits: formValue.traits || [],
            actions: formValue.actions || [],
            spells: [],
            legendaryActions: formValue.legendaryActions || []
        };
    }

    private buildAttributesObject
    (
        formValue: any,
        abilityModifier: (score: number) => number
    ): any 
    {
        return {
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
        };
    }

    private buildSpeedObject(): any 
    {
        return {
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
        };
    }

    mapMonsterToFormBasicValues
    (
        monster: any
    ): any 
    {
        return {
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
            public: monster.public !== undefined ? monster.public : true,
            hasLegendaryActions: monster.hasLegendaryActions || false,
            legendaryActionCount: monster.LegendaryCount || 3
        };
    }
}