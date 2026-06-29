import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';

export enum UserRole {
  ETUDIANT = 'ETUDIANT',
  ENSEIGNANT = 'ENSEIGNANT',
  CHEF_DEPARTEMENT = 'CHEF_DEPARTEMENT',
  RH = 'RH',
  COMPTABLE = 'COMPTABLE',
  SECRETARIAT = 'SECRETARIAT',
  BIBLIOTHECAIRE = 'BIBLIOTHECAIRE',
  RESP_INFRA = 'RESP_INFRA',
  ADMIN_SYSTEME = 'ADMIN_SYSTEME',
}

@Entity('utilisateurs')
export class User {
  @PrimaryGeneratedColumn()
  id_user: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  mot_de_passe: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.ETUDIANT,
  })
  role: UserRole;

  @Column({ type: 'varchar', length: 100, nullable: true })
  nom: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  prenom: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telephone: string;

  @Column({ default: true })
  actif: boolean;

  @Column({ type: 'timestamp', nullable: true })
  derniere_connexion: Date;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
