import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { DemandeConge } from '../../conges/entities/demande-conge.entity';
import { Note } from '../../notes/entities/note.entity';

@Entity('enseignants')
export class Enseignant {
  @PrimaryGeneratedColumn()
  id_enseignant: number;

  @Column({ type: 'varchar', length: 100 })
  nom: string;

  @Column({ type: 'varchar', length: 100 })
  prenom: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  grade: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  specialite: string;

  @Column({ type: 'date', nullable: true })
  date_embauche: Date;

  @Column({ type: 'int', default: 45 })
  solde_conges: number;

  @Column({ type: 'int', nullable: true })
  id_departement: number;

  @Column({ type: 'int', nullable: true })
  id_user: number;

  @OneToOne(() => User)
  @JoinColumn({ name: 'id_user' })
  utilisateur: User;

  @OneToMany(() => DemandeConge, (conge) => conge.enseignant)
  demandes_conge: DemandeConge[];

  @OneToMany(() => Note, (note) => note.enseignant)
  notes_saisies: Note[];

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
