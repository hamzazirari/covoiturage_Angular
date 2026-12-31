import { Component } from '@angular/core';
import { HeaderComponent } from './layout/header.component';
import { ListeTrajetsComponent } from './features/trajets/components/liste-trajets/liste-trajets.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ListeTrajetsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
