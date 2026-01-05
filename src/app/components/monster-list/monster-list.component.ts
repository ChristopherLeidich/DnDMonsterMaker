import { Component, OnInit, OnDestroy  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NpcService } from '../../services/npc.service';
import { NPC } from '../../models/npc.interfaces';
import { HeaderComponent } from '../header/header.component';

@Component
(
  {
      selector: 'app-monster-list',
      imports: [CommonModule, HeaderComponent],
      templateUrl: './monster-list.component.html',
      styleUrl: './monster-list.component.scss'
  }
)
export class MonsterListComponent implements OnInit 
{
    allMonsters: NPC[] = [];
    isLoading = true;
    errorMessage = '';
    openMenuId: string | null = null;

    constructor
    (
        private npcService: NpcService,
        private router: Router
    ) {}

    ngOnInit(): void 
    {
        this.loadAllMonsters();
        document.addEventListener
        (
            'click', 
            this.closeMenuOnOutsideClick.bind(this)
        );
    }

    ngOnDestroy(): void 
    {
        document.removeEventListener
        (
            'click', 
            this.closeMenuOnOutsideClick.bind(this)
        );
    }

    public loadAllMonsters(): void 
    {
        this.npcService.getAllNpcs().subscribe
        (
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

    openMonsterDetail
    (
        monsterId: string
    ): void 
    {
        this.router.navigate(['/monster', monsterId]);
    }

    toggleMenu
    (
        event: Event, 
        monsterId: string
    ): void 
    {
        event.stopPropagation();
        this.openMenuId = this.openMenuId === monsterId ? null : monsterId;
    }

    private closeMenuOnOutsideClick
    (
        event: Event
    ): void 
    {
        const target = event.target as HTMLElement;
        if (!target.closest('.card-menu')) 
        {
            this.openMenuId = null;
        }
    }

    editMonster
    (
        event: Event, 
        monsterId: string
    ): void 
    {
        event.stopPropagation();
        this.router.navigate(['/monster', monsterId, 'edit']);
    }

    deleteMonster
    (
        event: Event, 
        monsterId: string
    ): void 
    {
        event.stopPropagation();
        
        const monster = this.allMonsters.find(m => m.id === monsterId);
        const monsterName = monster?.name || 'this monster';
        const confirmationMessage = `Are you sure you want to delete "${monsterName}"? This action cannot be undone.`;
        
        if (confirm(confirmationMessage)) 
        {
            this.isLoading = true;
            this.npcService.deleteNpc(monsterId).subscribe
            (
                {
                    next: () => 
                    {
                        this.allMonsters = this.allMonsters.filter(m => m.id !== monsterId);
                        this.isLoading = false;
                        this.openMenuId = null;
                    },
                    error: (errorResponse) => 
                    {
                        console.error('Error deleting monster:', errorResponse);
                        this.errorMessage = 'Failed to delete monster';
                        this.isLoading = false;
                    }
                }
            );
        }
    }

    getChallengeRatingDisplay
    (
        challengeRating: string
    ): string 
    {
        return `CR ${challengeRating}`;
    }

    getMonsterTypeAndSize
    (
        monster: NPC
    ): string 
    {
        return `${monster.size} ${monster.creatureType}`;
    }
}