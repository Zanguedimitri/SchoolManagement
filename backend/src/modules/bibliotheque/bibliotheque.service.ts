import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ouvrage } from './entities/ouvrage.entity';
import { CreateOuvrageDto } from './dto/create-ouvrage.dto';

@Injectable()
export class BibliothequeService {
  constructor(
    @InjectRepository(Ouvrage)
    private ouvrageRepository: Repository<Ouvrage>,
  ) {}

  async findAll(search?: string): Promise<Ouvrage[]> {
    const query = this.ouvrageRepository.createQueryBuilder('o');
    if (search) {
      query.where(
        'LOWER(o.titre) LIKE LOWER(:search) OR LOWER(o.auteur) LIKE LOWER(:search) OR LOWER(o.isbn) LIKE LOWER(:search)',
        { search: `%${search}%` },
      );
    }
    return query.getMany();
  }

  async findOne(id: number): Promise<Ouvrage> {
    const ouvrage = await this.ouvrageRepository.findOne({ where: { id_ouvrage: id } });
    if (!ouvrage) throw new NotFoundException('Ouvrage non trouve');
    return ouvrage;
  }

  async create(createDto: CreateOuvrageDto): Promise<Ouvrage> {
    const ouvrage = this.ouvrageRepository.create(createDto);
    return this.ouvrageRepository.save(ouvrage);
  }

  async update(id: number, updateDto: Partial<CreateOuvrageDto>): Promise<Ouvrage> {
    await this.ouvrageRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.ouvrageRepository.delete(id);
  }
}
