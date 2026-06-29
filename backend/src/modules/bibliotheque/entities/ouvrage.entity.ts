import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ouvrages')
export class Ouvrage {
  @PrimaryGeneratedColumn()
  id_ouvrage: number;

  @Column({ type: 'varchar', length: 255 })
  titre: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  auteur: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  isbn: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  categorie: string;

  @Column({ type: 'int', default: 1 })
  exemplaires_total: number;

  @Column({ type: 'int', default: 1 })
  exemplaires_disponibles: number;

  @CreateDateColumn()
  date_creation: Date;

  @UpdateDateColumn()
  date_modification: Date;
}
