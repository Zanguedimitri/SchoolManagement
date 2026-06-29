export interface Etudiant {
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  date_naissance?: string;
  adresse?: string;
  statut: string;
  filiere?: string;
  niveau?: string;
  date_creation?: string;
}

export interface CreateEtudiantRequest {
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  date_naissance?: string;
  adresse?: string;
  filiere?: string;
  niveau?: string;
}
