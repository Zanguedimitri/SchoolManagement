export enum NoteType {
  CC = 'CC',
  TP = 'TP',
  EE = 'EE',
}

export interface Note {
  id_note: number;
  matricule: string;
  code_module: string;
  valeur: number;
  type: NoteType;
  date_saisie: string;
  enseignant?: { nom: string; prenom: string };
  etudiant?: { nom: string; prenom: string };
}

export interface CreateNoteRequest {
  matricule: string;
  code_module: string;
  valeur: number;
  type: NoteType;
  id_enseignant?: number;
}

export interface ReleveNotes {
  matricule: string;
  etudiant_nom: string;
  module: string;
  notes: { type: NoteType; valeur: number }[];
  moyenne: number;
  mention: string;
}
