import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Salle } from './entities/salle.entity';
import { CreateSalleDto } from './dto/create-salle.dto';

@Injectable()
export class InfrastructureService {
  constructor(
    @InjectRepository(Salle)
    private salleRepository: Repository<Salle>,
  ) {}

  async findAll(type?: string): Promise<Salle[]> {
    const query = this.salleRepository.createQueryBuilder('s');
    if (type) query.where('s.type = :type', { type });
    return query.getMany();
  }

  async findOne(id: number): Promise<Salle> {
    const salle = await this.salleRepository.findOne({ where: { id_salle: id } });
    if (!salle) throw new NotFoundException('Salle non trouvee');
    return salle;
  }

  async create(createDto: CreateSalleDto): Promise<Salle> {
    const salle = this.salleRepository.create(createDto);
    return this.salleRepository.save(salle);
  }

  async update(id: number, updateDto: Partial<CreateSalleDto>): Promise<Salle> {
    await this.salleRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async checkDisponibilite(id: number, jour: string, heureDebut: string, heureFin: string): Promise<boolean> {
    // Verifier si la salle est disponible
    const salle = await this.findOne(id);
    if (!salle.disponible) return false;
    
    // TODO: Verifier les conflits avec l'emploi du temps
    return true;
  }
}
