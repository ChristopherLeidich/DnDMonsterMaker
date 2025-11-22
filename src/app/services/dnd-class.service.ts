import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Species, Language, Character, DndClass } from '../models/dnd_class.model';
import { BehaviorSubject, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DndClassService {

  private dndSpeciesSignal = signal<Species[]>([]);
  private dndLanguageSignal = signal<Language[]>([]);
  private dndCharacterSignal = signal<Character[]>([]);
  private dndClassSignal = signal<DndClass[]>([]);
  private dndBackgroundSignal = signal<any[]>([]);
  private classWithSubclassesSignal = signal<any[]>([]);
  private speciesWithSubspeciesSignal = signal<Species[]>([]);
  private currentCharacterSubject = new BehaviorSubject<any>(null);
  public currentCharacter$ = this.currentCharacterSubject.asObservable();


  constructor(private http: HttpClient) { }

  getDndSpecies() {
    this.http.get<Species[]>('http://localhost:3000/species')
      .subscribe(dndClass => {
        console.log('Received from API:', dndClass); // <--- Add this
        // Parse traits if necessary
        dndClass.forEach(species => {
          if (typeof species.traits === 'string') {
            species.traits = JSON.parse(species.traits);
          }
        });
        this.dndSpeciesSignal.set(dndClass);
      });
  }

  getDndClass() {
    this.http.get<DndClass[]>('http://localhost:3000/class')
      .subscribe(dndClass => {
        console.log('Received from API:', dndClass);
        this.dndClassSignal.set(dndClass);
        return dndClass;
      });
  }

  getClassWithSubclasses() {
    this.http.get<any[]>('http://localhost:3000/class_with_subclasses')
      .subscribe(data => this.classWithSubclassesSignal.set(data));
  }

  getSpeciesWithSubspecies() {
    this.http.get<Species[]>('http://localhost:3000/species_with_subspecies')
      .subscribe(data => this.speciesWithSubspeciesSignal.set(data));
  }

  getCharacterById(id: number) {
    const token = localStorage.getItem('token');
    return this.http.get<any>(`http://localhost:3000/characters/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  getDndBackground() {
    this.http.get<any[]>('http://localhost:3000/background')
      .subscribe(dndBackground => { this.dndBackgroundSignal.set(dndBackground); });
  }

  getDndLanguage() {
    this.http.get<Language[]>('http://localhost:3000/languages')
      .subscribe(dndLanguage => { this.dndLanguageSignal.set(dndLanguage); });
  }

  getDndCharacter() {
    this.http.get<Character[]>('http://localhost:3000/characters')
      .subscribe(dndCharacter => { this.dndCharacterSignal.set(dndCharacter); });
  }

  get classWithSubclasses() {
    return this.classWithSubclassesSignal;
  }
  get dndSpecies() {
    return this.dndSpeciesSignal;
  }
  get dndLanguage() {
    return this.dndLanguageSignal;
  }
  get dndCharacter() {
    return this.dndCharacterSignal;
  }
  get dndClass() {
    return this.dndClassSignal;
  }
  get speciesWithSubspecies() {
    return this.speciesWithSubspeciesSignal;
  }
  get dndBackground() {
    return this.dndBackgroundSignal;
  }

  addDndSpecies(dndClass: Species) {
    this.http.post('http://localhost:3000/species', dndClass)
      .subscribe(() => this.getDndSpecies());
  }

  deleteDndSpecies(id: string) {
    this.http.delete(`http://localhost:3000/species/${id}`)
      .subscribe(() => this.getDndSpecies());
  }

  updateDndSpecies(id: string, dndClass: Species) {
    this.http.put(`http://localhost:3000/species/${id}`, dndClass)
      .subscribe(() => this.getDndSpecies());
  }

  getDndSpeciesById(id: string) {
    return this.dndSpeciesSignal().find(dndClass => dndClass.id === id);
  }

  addDndLanguage(dndLanguage: Language) {
    this.http.post('http://localhost:3000/languages', dndLanguage)
      .subscribe(() => this.getDndLanguage());
  }

  deleteDndLanguage(id: string) {
    this.http.delete(`http://localhost:3000/languages/${id}`)
      .subscribe(() => this.getDndLanguage());
  }

  updateDndLanguage(id: string, dndLanguage: Language) {
    this.http.put(`http://localhost:3000/languages/${id}`, dndLanguage)
      .subscribe(() => this.getDndLanguage());
  }

  getDndLanguageById(id: string) {
    return this.dndLanguageSignal().find(dndLanguage => dndLanguage.id === id);
  }

  getDndClassSubclassById(id: number): DndClass | undefined {
    return this.dndClassSignal().find(dndClass => dndClass.id === id);
  }

  addDndCharacter(dndCharacter: Character) {
    this.http.post('http://localhost:3000/characters', dndCharacter)
      .subscribe(() => this.getDndCharacter());
  }

  deleteDndCharacter(id: string) {
    this.http.delete(`http://localhost:3000/characters/${id}`)
      .subscribe(() => this.getDndCharacter());
  }

  updateDndCharacter(id: string, dndCharacter: Character): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.put(`http://localhost:3000/characters/${id}`, dndCharacter,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
  }

  getDndCharacterById(id: string) {
    return this.dndCharacterSignal().find(dndCharacter => dndCharacter.id === id);
  }

  updateCharacterLevel(charId: number, newLevel: number) {
    const token = localStorage.getItem('token');
    return this.http.put(
      `http://localhost:3000/characters/${charId}`,
      { level: Number(newLevel) },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }

  getModifier(attributeValue: number): number {
    return Math.floor((attributeValue - 10) / 2);
  }
  getSaveModifier(attributeValue: number, isProficient: boolean, proficiencyBonus: number): number {
    const baseMod = this.getModifier(attributeValue);
    return isProficient ? baseMod + proficiencyBonus : baseMod;
  }
  // Charakter Laden und als 'current' setzen
  loadCurrentCharacter(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    return new Observable(observer => {
      this.http.get<any>(`http://localhost:3000/characters/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      }).subscribe({
        next: character => {
          this.currentCharacterSubject.next(character);
          observer.next(character);
          observer.complete();
        },
        error: err => {
          observer.error(err);
        }
      });
    });
  }
  // Universal updaten
  updateCurrentCharacter(updates: any): void {
    const currentChar = this.currentCharacterSubject.value;
    if (currentChar) {
      Object.assign(currentChar, updates);
      this.currentCharacterSubject.next({ ...currentChar });
    }
  }
}

