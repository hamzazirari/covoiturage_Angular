import { Component, input } from '@angular/core';
import { StatutTrajetPipe } from '../../../../shared/pipes/statut-trajet.pipe';
import { Trajet } from '../../../../core/models/trajet.model';

@Component({
  selector: 'app-carte-trajet',
  standalone: true,
  imports: [StatutTrajetPipe],
  templateUrl: './carte-trajet.component.html',
  styleUrl: './carte-trajet.component.scss'
})
export class CarteTrajetComponent {
  readonly trajet = input.required<Trajet>();
}
