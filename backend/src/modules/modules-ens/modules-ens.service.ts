import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModuleEns } from './entities/module-ens.entity';
import { Inscription, InscriptionStatut } from './entities/inscription.entity';
import { EmploiTemps, EdtStatut } from './entities/emploi-temps.entity';
import { CreateModuleDto } from './dto/create-module.dto';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { CreateEdtDto } from './dto/create-edt.dto';

@Injectable()
export class ModulesEnsService {
  constructor(
    @InjectRepository(ModuleEns)
    private moduleRepository: Repository<ModuleEns>,
    @InjectRepository(Inscription)
    private inscriptionRepository: Repository<Inscription>,
    @InjectRepository(EmploiTemps)
    private edtRepository: Repository<EmploiTemps>,
  ) {}

  // --- Modules ---
  async findAll(semestre?: string): Promise<ModuleEns[]> {
    const query = this.moduleRepository.createQueryBuilder('m');
    if (semestre) query.where('m.semestre = :semestre', { semestre });
    return query.getMany();
  }

  async findOne(code: string): Promise<ModuleEns> {
    const module = await this.moduleRepository.findOne({
      where: { code_module: code },
    });
    if (!module) throw new NotFoundException('Module non trouve');
    return module;
  }

  async create(createDto: CreateModuleDto): Promise<ModuleEns> {
    const module = this.moduleRepository.create(createDto);
    return this.moduleRepository.save(module);
  }

  // --- Inscriptions ---
  async inscrire(createDto: CreateInscriptionDto): Promise<Inscription> {
    // Verifier capacite
    const module = await this.findOne(createDto.code_module);
    const count = await this.inscriptionRepository.count({
      where: { code_module: createDto.code_module, statut: InscriptionStatut.VALIDEE },
    });
    if (count >= module.capacite_max) {
      throw new BadRequestException('Capacite maximale atteinte pour ce module');
    }

    const inscription = this.inscriptionRepository.create(createDto);
    return this.inscriptionRepository.save(inscription);
  }

  async findInscriptionsByEtudiant(matricule: string): Promise<Inscription[]> {
    return this.inscriptionRepository.find({
      where: { matricule },
      relations: ['module'],
    });
  }

  // --- Emploi du temps ---
  async createEdt(createDto: CreateEdtDto): Promise<EmploiTemps> {
    const edt = this.edtRepository.create(createDto);
    return this.edtRepository.save(edt);
  }

  async findEdtByEtudiant(matricule: string, semaine: number, annee: string): Promise<EmploiTemps[]> {
    // Trouver les modules de l'etudiant puis leur emploi du temps
    const inscriptions = await this.inscriptionRepository.find({
      where: { matricule, statut: InscriptionStatut.VALIDEE },
    });

    const codeModules = inscriptions.map(i => i.code_module);
    if (codeModules.length === 0) return [];

    return this.edtRepository.createQueryBuilder('e')
      .leftJoinAndSelect('e.module', 'm')
      .leftJoinAndSelect('e.salle', 's')
      .where('e.code_module IN (:...codes)', { codes: codeModules })
      .andWhere('e.semaine = :semaine', { semaine })
      .andWhere('e.annee_academique = :annee', { annee })
      .andWhere('e.statut = :statut', { statut: EdtStatut.VALIDE })
      .orderBy('e.jour', 'ASC')
      .addOrderBy('e.heure_debut', 'ASC')
      .getMany();
  }

  async validerEdt(id: number): Promise<EmploiTemps> {
    await this.edtRepository.update(id, { statut: EdtStatut.VALIDE });
    return this.edtRepository.findOne({ where: { id_edt: id } }) as Promise<EmploiTemps>;
  }
}
