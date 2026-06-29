import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Enseignant } from '../../enseignants/entities/enseignant.entity';

export enum CongeType {
  ANNUEL = 'annuel',
  MALADIE = 'maladie',
  FORMATION = 'formation',
  MATERNITE = 'maternite',
  SANS_SOLDE = 'sans_solde',
}

export enum CongeStatut {
  ATTENTE = 'attente',
  APPROUVE = 'approuve',
  REFUSE = 'refuse',
  ANNULE = 'annule',
}

@Entity('demandes_conge')
export class DemandeConge {
  @PrimaryGeneratedColumn()
  id_conge: number;

  @Column({ type: 'int' })
  id_enseignant: number;

  @Column({ type: 'date' })
  date_debut: Date;

  @Column({ type: 'date' })
  date_fin: Date;

  @Column({
    type: 'enum',
    enum: CongeType,
    default: CongeType.ANNUEL,
  })
  type: CongeType;

  @Column({ type: 'text', nullable: true })
  motif: string;

  @Column({
    type: 'enum',
    enum: CongeStatut,
    default: CongeStatut.ATTENTE,
  })
  statut: CongeStatut;

  @Column({ type: 'text', nullable: true })
  commentaire: string | null;

  @CreateDateColumn()
  date_demande: Date;

  @Column({ type: 'timestamp', nullable: true })
  date_traitement: Date | null;

  @ManyToOne(() => Enseignant, (enseignant) => enseignant.demandes_conge)
  @JoinColumn({ name: 'id_enseignant' })
  enseignant: Enseignant;
}
