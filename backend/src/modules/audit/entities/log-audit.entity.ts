import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('logs_audit')
export class LogAudit {
  @PrimaryGeneratedColumn()
  id_log: number;

  @Column({ type: 'int', nullable: true })
  id_user: number | null;

  @Column({ type: 'varchar', length: 50 })
  action: string;

  @Column({ type: 'varchar', length: 50 })
  entite: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  id_entite: string | null;

  @Column({ type: 'text', nullable: true })
  details: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  adresse_ip: string | null;

  @CreateDateColumn()
  date_action: Date;
}
