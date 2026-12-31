import { HttpClient } from '@angular/common/http';
import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { finalize, map } from 'rxjs';
import { TrajetApiResponse } from '../models/trajet-api.model';
import { Trajet } from '../models/trajet.model';

@Injectable({
  providedIn: 'root'
})
export class TrajetService {
  private readonly http = inject(HttpClient);
  private readonly trajetsState = signal<Trajet[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);

  readonly trajets = this.trajetsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  getTrajets(): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    this.http.get<TrajetApiResponse[]>('/api/trajets')
      .pipe(
        map((responses) => responses.map((response) => this.toTrajet(response))),
        finalize(() => this.loadingState.set(false))
      )
      .subscribe({
        next: (trajets) => this.trajetsState.set(trajets),
        error: (error: unknown) => this.errorState.set(this.messageErreur(error))
      });
  }

  private messageErreur(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      return error.message;
    }

    if (error instanceof Error) {
      return error.message;
    }

    return 'Une erreur est survenue lors du chargement des trajets.';
  }

  private toTrajet(response: TrajetApiResponse): Trajet {
    const dernierPoint = response.pointsArret.at(-1);
    if (!dernierPoint) {
      throw new Error(`Le trajet ${response.id} ne contient aucun point d'arrêt.`);
    }

    return {
      id: response.id,
      villeDepart: response.villeDepart,
      villeArrivee: response.villeArrivee,
      date: response.dateDepart.slice(0, 10),
      heure: response.dateDepart.slice(11, 16),
      prix: dernierPoint.prixDepuisDepart,
      placesRestantes: response.placesRestantes,
      statut: response.statut,
      pointsArret: response.pointsArret.map((point) => ({
        id: point.id,
        ville: point.ville,
        heure: point.heurePassage.slice(11, 16),
        prix: point.prixDepuisDepart,
        ordre: point.ordre
      }))
    };
  }
}
