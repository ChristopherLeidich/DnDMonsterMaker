import { Component, Input, ViewEncapsulation } from '@angular/core';

@Component
(
    {
        selector: 'app-header',
        standalone: true,
        imports: [],
        templateUrl: './header.component.html',
        styleUrls: ['./header.component.scss'],
        encapsulation: ViewEncapsulation.None
    }
)
export class HeaderComponent 
{
    @Input() mainTitle: string = 'Welcome to DnD Monstermaker';
    @Input() subTitle: string = 'Login to manage your characters!';
}