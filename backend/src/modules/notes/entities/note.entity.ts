import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Etudiant } from '../../etudiants/entities/etudiant.entity';
import { Enseignant } from '../../enseignants/entities/enseignant.entity';
import { ModuleEns } from '../../modules-ens/entities/module-ens.entity';

export enum NoteType {
  CC = 'CC',
  TP = 'TP',
  EE = 'EE',
}

@Entity('notes')
export class Note {
  @PrimaryGeneratedColumn()
  id_note: number;

  @Column({ type: 'varchar', length: 20 })
  matricule: string;

  @Column({ type: 'varchar', length: 20 })
  code_module: string;

  @Column({ type: 'decimal', precision: 4, scale: 2 })
  valeur: number;

  @Column({
    type: 'enum',
    enum: NoteType,
    default: NoteType.CC,
  })
  type: NoteType;

  @Column({ type: 'int', nullable: true })
  id_enseignant: number;

  @Column({ type: 'varchar', length: 10, nullable: true })
  semestre: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  annee_academique: string;

  @CreateDateColumn()
  date_saisie: Date;

  @ManyToOne(() => Etudiant, (etudiant) => etudiant.notes)
  @JoinColumn({ name: 'matricule', referencedColumnName: 'matricule' })
  etudiant: Etudiant;

  @ManyToOne(() => Enseignant, (enseignant) => enseignant.notes_saisies)
  @JoinColumn({ name: 'id_enseignant' })
  enseignant: Enseignant;

  @ManyToOne(() => ModuleEns, (module) => module.notes)
  @JoinColumn({ name: 'code_module', referencedColumnName: 'code_module' })
  module: ModuleEns;
}
