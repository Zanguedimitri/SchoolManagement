import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { EtudiantsService } from './etudiants.service';
import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Etudiants')
@Controller('etudiants')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class EtudiantsController {
  constructor(private etudiantsService: EtudiantsService) {}

  @Get()
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.SECRETARIAT, UserRole.ENSEIGNANT, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Liste des etudiants (pagines)' })
  @ApiQuery({ name: 'cursor', required: false })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async findAll(
    @Query('cursor') cursor?: string,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit?: number,
  ) {
    return this.etudiantsService.findAll(cursor, limit);
  }

  @Get('search')
  @ApiOperation({ summary: 'Rechercher des etudiants' })
  async search(@Query('q') query: string): Promise<Etudiant[]> {
    return this.etudiantsService.search(query);
  }

  @Get(':matricule')
  @ApiOperation({ summary: 'Detail d\'un etudiant' })
  async findOne(@Param('matricule') matricule: string): Promise<Etudiant> {
    return this.etudiantsService.findOne(matricule);
  }

  @Post()
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Inscrire un etudiant' })
  async create(@Body() createDto: CreateEtudiantDto): Promise<Etudiant> {
    return this.etudiantsService.create(createDto);
  }

  @Patch(':matricule')
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Modifier un etudiant' })
  async update(
    @Param('matricule') matricule: string,
    @Body() updateDto: UpdateEtudiantDto,
  ): Promise<Etudiant> {
    return this.etudiantsService.update(matricule, updateDto);
  }

  @Delete(':matricule')
  @Roles(UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Desactiver un etudiant' })
  async remove(@Param('matricule') matricule: string): Promise<void> {
    return this.etudiantsService.remove(matricule);
  }
}
