import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum PaiementType {
  SCOLARITE = 'scolarite',
  FRAIS_INSCRIPTION = 'frais_inscription',
  FRAIS_EXAMEN = 'frais_examen',
  AUTRE = 'autre',
}

export enum PaiementStatut {
  EN_ATTENTE = 'en_attente',
  PAYE = 'paye',
  ANNULE = 'annule',
  REMBOURSE = 'rembourse',
}

@Entity('paiements')
export class Paiement {
  @PrimaryGeneratedColumn()
  id_paiement: number;

  @Column({ type: 'varchar', length: 20 })
  matricule: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  montant: number;

  @Column({
    type: 'enum',
    enum: PaiementType,
    default: PaiementType.SCOLARITE,
  })
  type: PaiementType;

  @Column({
    type: 'enum',
    enum: PaiementStatut,
    default: PaiementStatut.EN_ATTENTE,
  })
  statut: PaiementStatut;

  @Column({ type: 'varchar', length: 100, nullable: true })
  reference: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  methode_paiement: string;

  @CreateDateColumn()
  date_paiement: Date;
}
