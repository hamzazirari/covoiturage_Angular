export interface TrajetApiPointArret {
  id: number;
  ville: string;
  ordre: number;
  heurePassage: string;
  prixDepuisDepart: number;
}

export interface TrajetApiResponse {
  id: number;
  villeDepart: string;
  villeArrivee: string;
  dateDepart: string;
  placesRestantes: number;
  statut: string;
  pointsArret: TrajetApiPointArret[];
}
