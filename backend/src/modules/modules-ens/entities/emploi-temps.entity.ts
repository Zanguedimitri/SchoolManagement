import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ModuleEns } from './module-ens.entity';
import { Salle } from '../../infrastructure/entities/salle.entity';

export enum SeanceType {
  COURS = 'COURS',
  TD = 'TD',
  TP = 'TP',
}

export enum EdtStatut {
  BROUILLON = 'brouillon',
  EN_ATTENTE = 'en_attente',
  VALIDE = 'valide',
}

@Entity('emploi_temps')
export class EmploiTemps {
  @PrimaryGeneratedColumn()
  id_edt: number;

  @Column({ type: 'varchar', length: 20 })
  code_module: string;

  @Column({ type: 'int', nullable: true })
  id_salle: number;

  @Column({ type: 'varchar', length: 10 })
  jour: string;

  @Column({ type: 'time' })
  heure_debut: string;

  @Column({ type: 'time' })
  heure_fin: string;

  @Column({
    type: 'enum',
    enum: SeanceType,
    default: SeanceType.COURS,
  })
  type_seance: SeanceType;

  @Column({ type: 'int' })
  semaine: number;

  @Column({ type: 'varchar', length: 10 })
  annee_academique: string;

  @Column({
    type: 'enum',
    enum: EdtStatut,
    default: EdtStatut.BROUILLON,
  })
  statut: EdtStatut;

  @ManyToOne(() => ModuleEns, (module) => module.emplois_temps)
  @JoinColumn({ name: 'code_module', referencedColumnName: 'code_module' })
  module: ModuleEns;

  @ManyToOne(() => Salle, (salle) => salle.emplois_temps)
  @JoinColumn({ name: 'id_salle' })
  salle: Salle;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
