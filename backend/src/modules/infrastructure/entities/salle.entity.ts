import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { EmploiTemps } from '../../modules-ens/entities/emploi-temps.entity';

export enum SalleType {
  COURS = 'cours',
  LABORATOIRE = 'laboratoire',
  AMPHITHEATRE = 'amphitheatre',
  BUREAU = 'bureau',
}

@Entity('salles')
export class Salle {
  @PrimaryGeneratedColumn()
  id_salle: number;

  @Column({ type: 'varchar', length: 100 })
  nom: string;

  @Column({ type: 'int', default: 30 })
  capacite: number;

  @Column({
    type: 'enum',
    enum: SalleType,
    default: SalleType.COURS,
  })
  type: SalleType;

  @Column({ type: 'varchar', length: 200, nullable: true })
  localisation: string;

  @Column({ type: 'boolean', default: true })
  disponible: boolean;

  @OneToMany(() => EmploiTemps, (edt) => edt.salle)
  emplois_temps: EmploiTemps[];

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
