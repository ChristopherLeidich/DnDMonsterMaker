import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { NPC } from '../models/npc.interfaces';

@Injectable
(
    {
        providedIn: 'root'
    }
)
export class NpcService 
{
    private apiUrl = `${environment.apiUrl}/npcs`;

    constructor
    (
        private httpClient: HttpClient
    ) {}

    getAllNpcs(): Observable<NPC[]> 
    {
        const authToken = this.getAuthToken();
        
        if (authToken) 
        {
            const headers = new HttpHeaders(
                {
                    'Authorization': `Bearer ${authToken}`
                });
            return this.httpClient.get<NPC[]>(this.apiUrl, { headers });
        }
        
        return this.httpClient.get<NPC[]>(this.apiUrl);
    }

    getNpcById(npcId: string): Observable<NPC> 
    {
        const authToken = this.getAuthToken();
        
        if (authToken) 
        {
            const headers = new HttpHeaders(
                {
                    'Authorization': `Bearer ${authToken}`
                });
            return this.httpClient.get<NPC>(`${this.apiUrl}/${npcId}`, { headers });
        }
        
        return this.httpClient.get<NPC>(`${this.apiUrl}/${npcId}`);
    }

    createNpc(npcData: NPC): Observable<NPC> 
    {
        const authToken = this.getAuthToken();
        const headers = new HttpHeaders(
            {
                'Authorization': `Bearer ${authToken}`
            });

        return this.httpClient.post<NPC>(this.apiUrl, npcData, { headers });
    }

    updateNpc(npcId: string, npcData: Partial<NPC>): Observable<NPC> 
    {
        const authToken = this.getAuthToken();
        const headers = new HttpHeaders(
            {
                'Authorization': `Bearer ${authToken}`
            });

        return this.httpClient.put<NPC>(`${this.apiUrl}/${npcId}`, npcData, { headers });
    }

    deleteNpc(npcId: string): Observable<void> 
    {
        const authToken = this.getAuthToken();
        const headers = new HttpHeaders(
            {
                'Authorization': `Bearer ${authToken}`
            });

        return this.httpClient.delete<void>(`${this.apiUrl}/${npcId}`, { headers });
    }

    private getAuthToken(): string | null 
    {
        return localStorage.getItem('auth_token');
    }
}