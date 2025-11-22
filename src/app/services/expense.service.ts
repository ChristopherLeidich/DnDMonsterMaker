import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';
import { HttpClient } from '@angular/common/http';
import { Spell } from '../models/spell.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  private expenseSignal = signal<Expense[]>([]);
  private SpellSignal = signal<Spell[]>([]);

  constructor(private http: HttpClient) { }

  getExpenses() {
    this.http.get<Expense[]>('https://api.example.com/expenses')
      .subscribe(expenses => { this.expenseSignal.set(expenses);});
  }
  getSpell(){
    this.http.get<Spell[]>('https://api.example.com/spells')
      .subscribe(spells => { this.SpellSignal.set(spells);});
  }

  get expenses() {
    return this.expenseSignal;
  }
  get spells() {
    return this.SpellSignal;
  }

  // Add and delete methods for expenses
  addExpense(expense: Expense) {
    this.http.post('https://api.example.com/expenses', expense)
      .subscribe(() => this.getExpenses());
  }

  deleteExpense(id: string) {
    this.http.delete(`https://api.example.com/expenses/${id}`)
    .subscribe(() => this.getExpenses());
  }

  updateExpense(id: string, expense: Expense) {
    this.http.put(`https://api.example.com/expenses/${id}`, expense)
      .subscribe(() => this.getExpenses());
  }

  getExpenseById(id: string) {
    return this.expenseSignal().find(expense => expense.id === id);
  }

  // Add and delete methods for spells
  addSpell(spell: Spell) {
    this.http.post('https://api.example.com/spells', spell)
      .subscribe(() => this.getSpell());
  }

  deleteSpell(id: string) {
    this.http.delete(`https://api.example.com/spells/${id}`)
    .subscribe(() => this.getSpell());
  }

  updateSpell(id: string, spell: Spell) {
    this.http.put(`https://api.example.com/spells/${id}`, spell)
      .subscribe(() => this.getSpell());
  }

  getSpellById(id: string) {
    return this.SpellSignal().find(spell => spell.id === id);
  }
}
