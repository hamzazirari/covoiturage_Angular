import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteTrajetComponent } from '../carte-trajet/carte-trajet.component';
import { TrajetService } from '../../../../core/services/trajet.service';

@Component({
  selector: 'app-liste-trajets',
  standalone: true,
  imports: [FormsModule, CarteTrajetComponent],
  templateUrl: './liste-trajets.component.html',
  styleUrl: './liste-trajets.component.scss'
})
export class ListeTrajetsComponent implements OnInit {
  readonly trajetService = inject(TrajetService);
  readonly filtreDepart = signal('');
  readonly filtreArrivee = signal('');

  readonly trajetsFiltres = computed(() => {
    const depart = this.filtreDepart().trim().toLowerCase();
    const arrivee = this.filtreArrivee().trim().toLowerCase();

    return this.trajetService.trajets().filter((trajet) =>
      trajet.villeDepart.toLowerCase().includes(depart)
      && trajet.villeArrivee.toLowerCase().includes(arrivee)
    );
  });

  get filtreDepartValue(): string {
    return this.filtreDepart();
  }

  set filtreDepartValue(value: string) {
    this.filtreDepart.set(value);
  }

  get filtreArriveeValue(): string {
    return this.filtreArrivee();
  }

  set filtreArriveeValue(value: string) {
    this.filtreArrivee.set(value);
  }

  ngOnInit(): void {
    this.trajetService.getTrajets();
  }
}
