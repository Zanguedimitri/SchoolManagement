import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Etudiant } from '../../etudiants/entities/etudiant.entity';
import { ModuleEns } from './module-ens.entity';

export enum InscriptionStatut {
  EN_COURS = 'en_cours',
  VALIDEE = 'validee',
  ANNULEE = 'annulee',
}

@Entity('inscriptions')
export class Inscription {
  @PrimaryGeneratedColumn()
  id_inscription: number;

  @Column({ type: 'varchar', length: 20 })
  matricule: string;

  @Column({ type: 'varchar', length: 20 })
  code_module: string;

  @Column({
    type: 'enum',
    enum: InscriptionStatut,
    default: InscriptionStatut.EN_COURS,
  })
  statut: InscriptionStatut;

  @CreateDateColumn()
  date_inscription: Date;

  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions)
  @JoinColumn({ name: 'matricule', referencedColumnName: 'matricule' })
  etudiant: Etudiant;

  @ManyToOne(() => ModuleEns, (module) => module.inscriptions)
  @JoinColumn({ name: 'code_module', referencedColumnName: 'code_module' })
  module: ModuleEns;
}
