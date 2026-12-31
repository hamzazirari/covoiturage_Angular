import { Component, input } from '@angular/core';
import { Trajet } from '../../../../core/models/trajet.model';

@Component({
  selector: 'app-detail-trajet',
  standalone: true,
  templateUrl: './detail-trajet.component.html',
  styleUrl: './detail-trajet.component.scss'
})
export class DetailTrajetComponent {
  readonly trajet = input.required<Trajet>();
}
