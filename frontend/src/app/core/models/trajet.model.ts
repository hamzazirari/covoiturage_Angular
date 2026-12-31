import { PointArret } from './point-arret.model';

export interface Trajet {
  id: number;
  villeDepart: string;
  villeArrivee: string;
  date: string;
  heure: string;
  prix: number;
  placesRestantes: number;
  statut: string;
  pointsArret: PointArret[];
}
