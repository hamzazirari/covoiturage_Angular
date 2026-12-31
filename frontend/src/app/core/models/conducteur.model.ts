export interface Conducteur {
  id: number;
  nom: string;
  prenom: string;
  photo?: string | null;
  note?: number | null;
}
