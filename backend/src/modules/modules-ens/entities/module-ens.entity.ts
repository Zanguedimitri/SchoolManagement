import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Note } from '../../notes/entities/note.entity';
import { Inscription } from './inscription.entity';
import { EmploiTemps } from './emploi-temps.entity';

@Entity('modules')
export class ModuleEns {
  @PrimaryColumn({ type: 'varchar', length: 20 })
  code_module: string;

  @Column({ type: 'varchar', length: 200 })
  libelle: string;

  @Column({ type: 'int', default: 4 })
  credits: number;

  @Column({ type: 'varchar', length: 20, nullable: true })
  semestre: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'int', nullable: true })
  id_departement: number;

  @Column({ type: 'int', nullable: true })
  id_enseignant: number;

  @Column({ type: 'int', default: 100 })
  capacite_max: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.3 })
  coef_cc: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.3 })
  coef_tp: number;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.4 })
  coef_ee: number;

  @OneToMany(() => Note, (note) => note.module)
  notes: Note[];

  @OneToMany(() => Inscription, (inscription) => inscription.module)
  inscriptions: Inscription[];

  @OneToMany(() => EmploiTemps, (edt) => edt.module)
  emplois_temps: EmploiTemps[];

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
