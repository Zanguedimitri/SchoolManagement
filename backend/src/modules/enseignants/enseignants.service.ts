import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enseignant } from './entities/enseignant.entity';
import { CreateEnseignantDto } from './dto/create-enseignant.dto';
import { UpdateEnseignantDto } from './dto/update-enseignant.dto';

@Injectable()
export class EnseignantsService {
  constructor(
    @InjectRepository(Enseignant)
    private enseignantRepository: Repository<Enseignant>,
  ) {}

  async findAll(): Promise<Enseignant[]> {
    return this.enseignantRepository.find({
      order: { nom: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Enseignant> {
    const enseignant = await this.enseignantRepository.findOne({
      where: { id_enseignant: id },
    });
    if (!enseignant) throw new NotFoundException('Enseignant non trouve');
    return enseignant;
  }

  async create(createDto: CreateEnseignantDto): Promise<Enseignant> {
    const enseignant = this.enseignantRepository.create(createDto);
    return this.enseignantRepository.save(enseignant);
  }

  async update(id: number, updateDto: UpdateEnseignantDto): Promise<Enseignant> {
    await this.enseignantRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async getChargeHoraire(id: number): Promise<any> {
    const enseignant = await this.findOne(id);
    // Calcul simplifie de la charge horaire
    return {
      id_enseignant: id,
      enseignant: `${enseignant.nom} ${enseignant.prenom}`,
      heures_cours: 0, // A calculer avec les donnees EDT
      heures_td: 0,
      heures_tp: 0,
      total: 0,
    };
  }
}
