import { Injectable } from '@angular/core';
import { DiceRoll } from '@dice-roller/rpg-dice-roller';

@Injectable({
  providedIn: 'root'
})

export class DiceRollerService {

  constructor() { }

  rollDicetest() {
    const roll = new DiceRoll('4d6');
    return roll;
  }

  rollDice(formula: string) {
    const roll = new DiceRoll(formula);
    return roll;
  }
}
