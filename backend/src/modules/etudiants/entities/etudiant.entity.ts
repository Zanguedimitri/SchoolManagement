import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Note } from '../../notes/entities/note.entity';
import { Inscription } from '../../modules-ens/entities/inscription.entity';

@Entity('etudiants')
export class Etudiant {
  @PrimaryColumn({ type: 'varchar', length: 20 })
  matricule: string;

  @Column({ type: 'varchar', length: 100 })
  nom: string;

  @Column({ type: 'varchar', length: 100 })
  prenom: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telephone: string;

  @Column({ type: 'date', nullable: true })
  date_naissance: Date;

  @Column({ type: 'text', nullable: true })
  adresse: string;

  @Column({ type: 'varchar', length: 20, default: 'actif' })
  statut: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  filiere: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  niveau: string;

  @Column({ type: 'int', nullable: true })
  id_user: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  utilisateur: User;

  @OneToMany(() => Note, (note) => note.etudiant)
  notes: Note[];

  @OneToMany(() => Inscription, (inscription) => inscription.etudiant)
  inscriptions: Inscription[];

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
