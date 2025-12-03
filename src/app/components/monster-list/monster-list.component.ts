import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NpcService } from '../../services/npc.service';
import { NPC } from '../../models/npc.interfaces';

@Component
(
  {
      selector: 'app-monster-list',
      imports: [CommonModule],
      templateUrl: './monster-list.component.html',
      styleUrl: './monster-list.component.scss'
  }
)
export class MonsterListComponent implements OnInit 
{
  allMonsters: NPC[] = [];
  isLoading = true;
  errorMessage = '';

  constructor
  (
    private npcService: NpcService,
    private router: Router
  ) 
  {}

  ngOnInit(): void 
  {
    this.loadAllMonsters();
  }

  public loadAllMonsters(): void 
  {
    this.npcService.getAllNpcs().subscribe(
    {
      next: (monstersResponse) => 
      {
        this.allMonsters = monstersResponse;
        this.isLoading = false;
      },
      error: (errorResponse) => 
      {
        console.error('Error loading monsters:', errorResponse);
        this.errorMessage = 'Failed to load monsters from server';
        this.isLoading = false;
        }
      }
    );
  }

  openMonsterDetail(monsterId: string): void 
  {
      this.router.navigate(['/monster', monsterId]);
  }

  getChallengeRatingDisplay(challengeRating: string): string 
  {
    return `CR ${challengeRating}`;
  }

  getMonsterTypeAndSize(monster: NPC): string 
  {
    return `${monster.size} ${monster.creatureType}`;
  }
}