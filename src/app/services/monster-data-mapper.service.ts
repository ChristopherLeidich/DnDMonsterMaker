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
            speed: this.mapSpeedData(formValue.speed),
            skills: this.mapSkillsData(formValue.skills),
            senses: this.mapSensesData(formValue.senses),
            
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

    private mapSpeedData
    (
        speedFormValue: any
    ): any 
    {
        if (!speedFormValue) 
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

        return {
            units: speedFormValue.units,
            walk: speedFormValue.walk,
            walkType: 'Walk',
            fly: speedFormValue.fly,
            flyType: 'Fly',
            swim: speedFormValue.swim,
            swimType: 'Swim',
            burrow: speedFormValue.burrow,
            burrowType: 'Burrow',
            climb: speedFormValue.climb,
            climbType: 'Climb'
        };
    }

    private mapSkillsData
    (
        skillsFormValue: any
    ): any 
    {
        if (!skillsFormValue) 
        {
            return {};
        }

        return {
            athletics: skillsFormValue.athletics,
            athleticsAttribute: skillsFormValue.athleticsAttribute,
            athleticsProficiencie: skillsFormValue.athleticsProficiencie,
            
            acrobatics: skillsFormValue.acrobatics,
            acrobaticsAttribute: skillsFormValue.acrobaticsAttribute,
            acrobaticsProficiencie: skillsFormValue.acrobaticsProficiencie,
            
            sleightOfHand: skillsFormValue.sleightOfHand,
            sleightOfHandAttribute: skillsFormValue.sleightOfHandAttribute,
            sleightOfHandProficiencie: skillsFormValue.sleightOfHandProficiencie,
            
            arcana: skillsFormValue.arcana,
            arcanaAttribute: skillsFormValue.arcanaAttribute,
            arcanaProficiencie: skillsFormValue.arcanaProficiencie,
            
            history: skillsFormValue.history,
            historyAttribute: skillsFormValue.historyAttribute,
            historyProficiencie: skillsFormValue.historyProficiencie,
            
            investigation: skillsFormValue.investigation,
            investigationAttribute: skillsFormValue.investigationAttribute,
            investigationProficiencie: skillsFormValue.investigationProficiencie,
            
            nature: skillsFormValue.nature,
            natureAttribute: skillsFormValue.natureAttribute,
            natureProficiencie: skillsFormValue.natureProficiencie,
            
            religion: skillsFormValue.religion,
            religionAttribute: skillsFormValue.religionAttribute,
            religionProficiencie: skillsFormValue.religionProficiencie,
            
            animalHandling: skillsFormValue.animalHandling,
            animalHandlingAttribute: skillsFormValue.animalHandlingAttribute,
            animalHandlingProficiencie: skillsFormValue.animalHandlingProficiencie,
            
            insight: skillsFormValue.insight,
            insightAttribute: skillsFormValue.insightAttribute,
            insightProficiencie: skillsFormValue.insightProficiencie,
            
            medicine: skillsFormValue.medicine,
            medicineAttribute: skillsFormValue.medicineAttribute,
            medicineProficiencie: skillsFormValue.medicineProficiencie,
            
            perception: skillsFormValue.perception,
            perceptionAttribute: skillsFormValue.perceptionAttribute,
            perceptionProficiencie: skillsFormValue.perceptionProficiencie,
            
            survival: skillsFormValue.survival,
            survivalAttribute: skillsFormValue.survivalAttribute,
            survivalProficiencie: skillsFormValue.survivalProficiencie,
            
            deception: skillsFormValue.deception,
            deceptionAttribute: skillsFormValue.deceptionAttribute,
            deceptionProficiencie: skillsFormValue.deceptionProficiencie,
            
            intimidation: skillsFormValue.intimidation,
            intimidationAttribute: skillsFormValue.intimidationAttribute,
            intimidationProficiencie: skillsFormValue.intimidationProficiencie,
            
            performance: skillsFormValue.performance,
            performanceAttribute: skillsFormValue.performanceAttribute,
            performanceProficiencie: skillsFormValue.performanceProficiencie,
            
            persuasion: skillsFormValue.persuasion,
            persuasionAttribute: skillsFormValue.persuasionAttribute,
            persuasionProficiencie: skillsFormValue.persuasionProficiencie
        };
    }

    private mapSensesData
    (
        sensesFormArray: any[]
    ): any[] 
    {
        if (!sensesFormArray || sensesFormArray.length === 0) 
        {
            return [];
        }

        return sensesFormArray.map
        (
            sense => 
            {
                const finalSenseType = sense.type === 'Custom' ? sense.customType : sense.type;
                
                return {
                    type: finalSenseType,
                    range: sense.range,
                    unit: sense.unit
                };
            }
        );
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
            legendaryActionCount: monster.LegendaryCount || 3,
            
            speed: this.mapMonsterSpeedToForm(monster.speed),
            skills: this.mapMonsterSkillsToForm(monster.skills)
        };
    }

    private mapMonsterSpeedToForm
    (
        speedData: any
    ): any 
    {
        if (!speedData) 
        {
            return {
                units: 'ft',
                walk: 30,
                fly: 0,
                swim: 0,
                burrow: 0,
                climb: 0
            };
        }

        return {
            units: speedData.units || 'ft',
            walk: speedData.walk || 0,
            fly: speedData.fly || 0,
            swim: speedData.swim || 0,
            burrow: speedData.burrow || 0,
            climb: speedData.climb || 0
        };
    }

    private mapMonsterSkillsToForm
    (
        skillsData: any
    ): any 
    {
        if (!skillsData) 
        {
            return {};
        }

        return {
            athletics: skillsData.athletics || 0,
            athleticsAttribute: skillsData.athleticsAttribute || 'Strength',
            athleticsProficiencie: skillsData.athleticsProficiencie || 'Untrained',
            
            acrobatics: skillsData.acrobatics || 0,
            acrobaticsAttribute: skillsData.acrobaticsAttribute || 'Dexterity',
            acrobaticsProficiencie: skillsData.acrobaticsProficiencie || 'Untrained',
            
            sleightOfHand: skillsData.sleightOfHand || 0,
            sleightOfHandAttribute: skillsData.sleightOfHandAttribute || 'Dexterity',
            sleightOfHandProficiencie: skillsData.sleightOfHandProficiencie || 'Untrained',
            
            arcana: skillsData.arcana || 0,
            arcanaAttribute: skillsData.arcanaAttribute || 'Intelligence',
            arcanaProficiencie: skillsData.arcanaProficiencie || 'Untrained',
            
            history: skillsData.history || 0,
            historyAttribute: skillsData.historyAttribute || 'Intelligence',
            historyProficiencie: skillsData.historyProficiencie || 'Untrained',
            
            investigation: skillsData.investigation || 0,
            investigationAttribute: skillsData.investigationAttribute || 'Intelligence',
            investigationProficiencie: skillsData.investigationProficiencie || 'Untrained',
            
            nature: skillsData.nature || 0,
            natureAttribute: skillsData.natureAttribute || 'Intelligence',
            natureProficiencie: skillsData.natureProficiencie || 'Untrained',
            
            religion: skillsData.religion || 0,
            religionAttribute: skillsData.religionAttribute || 'Intelligence',
            religionProficiencie: skillsData.religionProficiencie || 'Untrained',
            
            animalHandling: skillsData.animalHandling || 0,
            animalHandlingAttribute: skillsData.animalHandlingAttribute || 'Wisdom',
            animalHandlingProficiencie: skillsData.animalHandlingProficiencie || 'Untrained',
            
            insight: skillsData.insight || 0,
            insightAttribute: skillsData.insightAttribute || 'Wisdom',
            insightProficiencie: skillsData.insightProficiencie || 'Untrained',
            
            medicine: skillsData.medicine || 0,
            medicineAttribute: skillsData.medicineAttribute || 'Wisdom',
            medicineProficiencie: skillsData.medicineProficiencie || 'Untrained',
            
            perception: skillsData.perception || 0,
            perceptionAttribute: skillsData.perceptionAttribute || 'Wisdom',
            perceptionProficiencie: skillsData.perceptionProficiencie || 'Untrained',
            
            survival: skillsData.survival || 0,
            survivalAttribute: skillsData.survivalAttribute || 'Wisdom',
            survivalProficiencie: skillsData.survivalProficiencie || 'Untrained',
            
            deception: skillsData.deception || 0,
            deceptionAttribute: skillsData.deceptionAttribute || 'Charisma',
            deceptionProficiencie: skillsData.deceptionProficiencie || 'Untrained',
            
            intimidation: skillsData.intimidation || 0,
            intimidationAttribute: skillsData.intimidationAttribute || 'Charisma',
            intimidationProficiencie: skillsData.intimidationProficiencie || 'Untrained',
            
            performance: skillsData.performance || 0,
            performanceAttribute: skillsData.performanceAttribute || 'Charisma',
            performanceProficiencie: skillsData.performanceProficiencie || 'Untrained',
            
            persuasion: skillsData.persuasion || 0,
            persuasionAttribute: skillsData.persuasionAttribute || 'Charisma',
            persuasionProficiencie: skillsData.persuasionProficiencie || 'Untrained'
        };
    }
}