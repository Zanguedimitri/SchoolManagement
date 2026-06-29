import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Note, NoteType } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { ModuleEns } from '../modules-ens/entities/module-ens.entity';

export interface ReleveNotes {
  matricule: string;
  etudiant_nom: string;
  module: string;
  notes: { type: NoteType; valeur: number }[];
  moyenne: number;
  mention: string;
}

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private noteRepository: Repository<Note>,
  ) {}

  async findByEtudiant(matricule: string, codeModule?: string): Promise<Note[]> {
    const query = this.noteRepository.createQueryBuilder('n')
      .leftJoinAndSelect('n.etudiant', 'e')
      .leftJoinAndSelect('n.module', 'm')
      .where('n.matricule = :matricule', { matricule });

    if (codeModule) {
      query.andWhere('n.code_module = :codeModule', { codeModule });
    }

    return query.orderBy('n.date_saisie', 'DESC').getMany();
  }

  async findByModule(codeModule: string): Promise<Note[]> {
    return this.noteRepository.find({
      where: { code_module: codeModule },
      relations: ['etudiant'],
      order: { date_saisie: 'DESC' },
    });
  }

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const note = this.noteRepository.create(createNoteDto);
    return this.noteRepository.save(note);
  }

  async createBatch(notes: CreateNoteDto[]): Promise<Note[]> {
    const entities = notes.map(n => this.noteRepository.create(n));
    return this.noteRepository.save(entities);
  }

  async calculerMoyenne(matricule: string, codeModule: string): Promise<number> {
    const notes = await this.findByEtudiant(matricule, codeModule);
    if (notes.length === 0) return 0;

    // Calcul pondere selon les coefficients du module
    const noteCC = notes.find(n => n.type === NoteType.CC);
    const noteTP = notes.find(n => n.type === NoteType.TP);
    const noteEE = notes.find(n => n.type === NoteType.EE);

    let total = 0;
    let coefTotal = 0;

    if (noteCC) { total += noteCC.valeur * 0.3; coefTotal += 0.3; }
    if (noteTP) { total += noteTP.valeur * 0.3; coefTotal += 0.3; }
    if (noteEE) { total += noteEE.valeur * 0.4; coefTotal += 0.4; }

    return coefTotal > 0 ? Math.round((total / coefTotal) * 100) / 100 : 0;
  }

  async genererReleve(matricule: string): Promise<ReleveNotes[]> {
    const notes = await this.findByEtudiant(matricule);
    
    // Grouper par module
    const byModule = new Map<string, Note[]>();
    notes.forEach(n => {
      const existing = byModule.get(n.code_module) || [];
      existing.push(n);
      byModule.set(n.code_module, existing);
    });

    const releve: ReleveNotes[] = [];
    for (const [code, moduleNotes] of byModule) {
      const moyenne = await this.calculerMoyenne(matricule, code);
      let mention = 'Echec';
      if (moyenne >= 16) mention = 'Tres Bien';
      else if (moyenne >= 14) mention = 'Bien';
      else if (moyenne >= 12) mention = 'Assez Bien';
      else if (moyenne >= 10) mention = 'Passable';

      releve.push({
        matricule,
        etudiant_nom: moduleNotes[0]?.etudiant?.nom + ' ' + moduleNotes[0]?.etudiant?.prenom || '',
        module: code,
        notes: moduleNotes.map(n => ({ type: n.type, valeur: Number(n.valeur) })),
        moyenne,
        mention,
      });
    }

    return releve;
  }
}
