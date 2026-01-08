import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../login/login.component';
import { AuthService } from '../../services/auth/auth.service';
import { CommonModule } from '@angular/common';

@Component
(
    {
        selector: 'app-homepage',
        imports: [HeaderComponent, RouterLink, CommonModule],
        templateUrl: './homepage.component.html',
        styleUrl: './homepage.component.scss'
    }
)
export class HomepageComponent 
{
    private router = inject(Router);
    private dialog = inject(MatDialog);
    private authService = inject(AuthService);

    onEasyCreationClick(): void
    {
        this.router.navigate(['/monster/create']);
    }

    onCompleteStatBlocksClick(): void
    {
        this.router.navigate(['/statblock']);
    }

    onSaveAndShareClick(): void
    {
        if (this.authService.isAuthenticated())
        {
            this.router.navigate(['/monster/create']);
        }
        else
        {
            this.dialog.open(LoginComponent, {
                width: '400px',
                disableClose: false
            });
        }
    }
}