import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DemandeConge, CongeStatut } from './entities/demande-conge.entity';
import { CreateCongeDto } from './dto/create-conge.dto';

@Injectable()
export class CongesService {
  constructor(
    @InjectRepository(DemandeConge)
    private congeRepository: Repository<DemandeConge>,
  ) {}

  async findAll(statut?: CongeStatut): Promise<DemandeConge[]> {
    const query = this.congeRepository.createQueryBuilder('c')
      .leftJoinAndSelect('c.enseignant', 'e')
      .orderBy('c.date_demande', 'DESC');

    if (statut) {
      query.where('c.statut = :statut', { statut });
    }

    return query.getMany();
  }

  async findByEnseignant(idEnseignant: number): Promise<DemandeConge[]> {
    return this.congeRepository.find({
      where: { id_enseignant: idEnseignant },
      order: { date_demande: 'DESC' },
    });
  }

  async create(createDto: CreateCongeDto): Promise<DemandeConge> {
    // Verifier que date_fin > date_debut
    if (new Date(createDto.date_fin) <= new Date(createDto.date_debut)) {
      throw new BadRequestException('La date de fin doit etre posterieure a la date de debut');
    }

    const conge = this.congeRepository.create(createDto);
    return this.congeRepository.save(conge);
  }

  async approuver(id: number, commentaire?: string): Promise<DemandeConge> {
    const conge = await this.congeRepository.findOne({ where: { id_conge: id } });
    if (!conge) throw new NotFoundException('Demande non trouvee');

    conge.statut = CongeStatut.APPROUVE;
    conge.commentaire = commentaire ?? null;
    conge.date_traitement = new Date();

    return this.congeRepository.save(conge);
  }

  async refuser(id: number, commentaire: string): Promise<DemandeConge> {
    const conge = await this.congeRepository.findOne({ where: { id_conge: id } });
    if (!conge) throw new NotFoundException('Demande non trouvee');

    conge.statut = CongeStatut.REFUSE;
    conge.commentaire = commentaire ?? null;
    conge.date_traitement = new Date();

    return this.congeRepository.save(conge);
  }
}
