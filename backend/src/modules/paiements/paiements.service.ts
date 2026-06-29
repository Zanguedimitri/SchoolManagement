import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paiement, PaiementStatut } from './entities/paiement.entity';
import { CreatePaiementDto } from './dto/create-paiement.dto';

@Injectable()
export class PaiementsService {
  constructor(
    @InjectRepository(Paiement)
    private paiementRepository: Repository<Paiement>,
  ) {}

  async findAll(): Promise<Paiement[]> {
    return this.paiementRepository.find({ order: { date_paiement: 'DESC' } });
  }

  async findByEtudiant(matricule: string): Promise<Paiement[]> {
    return this.paiementRepository.find({
      where: { matricule },
      order: { date_paiement: 'DESC' },
    });
  }

  async create(createDto: CreatePaiementDto): Promise<Paiement> {
    const paiement = this.paiementRepository.create({
      ...createDto,
      statut: PaiementStatut.EN_ATTENTE,
    });
    return this.paiementRepository.save(paiement);
  }

  async confirmer(id: number): Promise<Paiement> {
    await this.paiementRepository.update(id, { statut: PaiementStatut.PAYE });
    return this.paiementRepository.findOne({ where: { id_paiement: id } }) as Promise<Paiement>;
  }
}
