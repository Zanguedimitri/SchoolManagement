import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NotesService, ReleveNotes } from './notes.service';
import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Notes')
@Controller('notes')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Get('etudiant/:matricule')
  @Roles(UserRole.ETUDIANT, UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Notes d\'un etudiant' })
  async findByEtudiant(
    @Param('matricule') matricule: string,
    @Query('module') codeModule?: string,
  ): Promise<Note[]> {
    return this.notesService.findByEtudiant(matricule, codeModule);
  }

  @Get('module/:code')
  @Roles(UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Notes d\'un module' })
  async findByModule(@Param('code') codeModule: string): Promise<Note[]> {
    return this.notesService.findByModule(codeModule);
  }

  @Post()
  @Roles(UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Saisir une note' })
  async create(@Body() createNoteDto: CreateNoteDto): Promise<Note> {
    return this.notesService.create(createNoteDto);
  }

  @Post('batch')
  @Roles(UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Saisir plusieurs notes' })
  async createBatch(@Body() notes: CreateNoteDto[]): Promise<Note[]> {
    return this.notesService.createBatch(notes);
  }

  @Get('releve/:matricule')
  @Roles(UserRole.ETUDIANT, UserRole.SECRETARIAT, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Releve de notes complet' })
  async genererReleve(@Param('matricule') matricule: string): Promise<ReleveNotes[]> {
    return this.notesService.genererReleve(matricule);
  }
}
