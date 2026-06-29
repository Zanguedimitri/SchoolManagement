export enum UserRole {
  ETUDIANT = 'ETUDIANT',
  ENSEIGNANT = 'ENSEIGNANT',
  CHEF_DEPARTEMENT = 'CHEF_DEPARTEMENT',
  RH = 'RH',
  COMPTABLE = 'COMPTABLE',
  SECRETARIAT = 'SECRETARIAT',
  BIBLIOTHECAIRE = 'BIBLIOTHECAIRE',
  RESP_INFRA = 'RESP_INFRA',
  ADMIN_SYSTEME = 'ADMIN_SYSTEME',
}

export interface User {
  id_user: number;
  email: string;
  nom: string;
  prenom: string;
  role: UserRole;
  telephone?: string;
  actif: boolean;
  date_creation: string;
}

export interface LoginRequest {
  email: string;
  mot_de_passe: string;
}

export interface RegisterRequest {
  email: string;
  mot_de_passe: string;
  nom?: string;
  prenom?: string;
  role?: UserRole;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    nom: string;
    prenom: string;
    role: UserRole;
  };
}
