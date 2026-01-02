import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header.component';

@Component
(
    {
        selector: 'app-homepage',
        imports: [HeaderComponent, RouterLink],
        templateUrl: './homepage.component.html',
        styleUrl: './homepage.component.scss'
    }
)
export class HomepageComponent 
{
}