import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { LogAudit } from './entities/log-audit.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(LogAudit)
    private logRepository: Repository<LogAudit>,
  ) {}

  async log(userId: number | null, action: string, entite: string, idEntite?: string, details?: string, ip?: string): Promise<LogAudit> {
    const log = this.logRepository.create({
      id_user: userId ?? undefined,
      action,
      entite,
      id_entite: idEntite ?? null,
      details: details ?? null,
      adresse_ip: ip ?? null,
    } as DeepPartial<LogAudit>);
    return this.logRepository.save(log);
  }

  async findAll(cursor?: number, limit: number = 50): Promise<{ data: LogAudit[]; nextCursor: number | null }> {
    const query = this.logRepository.createQueryBuilder('l')
      .orderBy('l.date_action', 'DESC')
      .take(limit + 1);

    if (cursor) {
      query.where('l.id_log < :cursor', { cursor });
    }

    const results = await query.getMany();
    const hasMore = results.length > limit;
    const data = hasMore ? results.slice(0, limit) : results;
    const nextCursor = hasMore ? data[data.length - 1].id_log : null;

    return { data, nextCursor };
  }
}
