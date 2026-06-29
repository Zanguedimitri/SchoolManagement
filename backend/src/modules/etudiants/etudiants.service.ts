import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,
  ) {}

  async findAll(cursor?: string, limit: number = 20): Promise<{ data: Etudiant[]; nextCursor: string | null }> {
    const query = this.etudiantRepository.createQueryBuilder('e')
      .orderBy('e.matricule', 'ASC')
      .take(limit + 1);

    if (cursor) {
      query.where('e.matricule > :cursor', { cursor });
    }

    const results = await query.getMany();
    const hasMore = results.length > limit;
    const data = hasMore ? results.slice(0, limit) : results;
    const nextCursor = hasMore ? data[data.length - 1].matricule : null;

    return { data, nextCursor };
  }

  async findOne(matricule: string): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository.findOne({
      where: { matricule },
    });
    if (!etudiant) throw new NotFoundException('Etudiant non trouve');
    return etudiant;
  }

  async create(createDto: CreateEtudiantDto): Promise<Etudiant> {
    const etudiant = this.etudiantRepository.create(createDto);
    return this.etudiantRepository.save(etudiant);
  }

  async update(matricule: string, updateDto: UpdateEtudiantDto): Promise<Etudiant> {
    await this.etudiantRepository.update({ matricule }, updateDto);
    return this.findOne(matricule);
  }

  async remove(matricule: string): Promise<void> {
    await this.etudiantRepository.update({ matricule }, { statut: 'inactif' });
  }

  async search(query: string): Promise<Etudiant[]> {
    return this.etudiantRepository.createQueryBuilder('e')
      .where(
        'LOWER(e.nom) LIKE LOWER(:query) OR LOWER(e.prenom) LIKE LOWER(:query) OR LOWER(e.matricule) LIKE LOWER(:query)',
        { query: `%${query}%` },
      )
      .getMany();
  }
}
