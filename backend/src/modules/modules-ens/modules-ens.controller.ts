import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ModulesEnsService } from './modules-ens.service';
import { ModuleEns } from './entities/module-ens.entity';
import { Inscription } from './entities/inscription.entity';
import { EmploiTemps } from './entities/emploi-temps.entity';
import { CreateModuleDto } from './dto/create-module.dto';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { CreateEdtDto } from './dto/create-edt.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Modules')
@Controller('modules')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class ModulesEnsController {
  constructor(private modulesService: ModulesEnsService) {}

  @Get()
  @ApiOperation({ summary: 'Liste des modules' })
  async findAll(@Query('semestre') semestre?: string): Promise<ModuleEns[]> {
    return this.modulesService.findAll(semestre);
  }

  @Get(':code')
  @ApiOperation({ summary: 'Detail d\'un module' })
  async findOne(@Param('code') code: string): Promise<ModuleEns> {
    return this.modulesService.findOne(code);
  }

  @Post()
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Creer un module' })
  async create(@Body() createDto: CreateModuleDto): Promise<ModuleEns> {
    return this.modulesService.create(createDto);
  }

  @Post('inscriptions')
  @Roles(UserRole.ETUDIANT, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Inscrire a un module' })
  async inscrire(@Body() createDto: CreateInscriptionDto): Promise<Inscription> {
    return this.modulesService.inscrire(createDto);
  }

  @Get('inscriptions/:matricule')
  @ApiOperation({ summary: 'Inscriptions d\'un etudiant' })
  async findInscriptions(@Param('matricule') matricule: string): Promise<Inscription[]> {
    return this.modulesService.findInscriptionsByEtudiant(matricule);
  }

  @Post('emploi-temps')
  @Roles(UserRole.CHEF_DEPARTEMENT, UserRole.RESP_INFRA)
  @ApiOperation({ summary: 'Creer un emploi du temps' })
  async createEdt(@Body() createDto: CreateEdtDto): Promise<EmploiTemps> {
    return this.modulesService.createEdt(createDto);
  }

  @Get('emploi-temps/:matricule')
  @ApiOperation({ summary: 'Emploi du temps d\'un etudiant' })
  async findEdt(
    @Param('matricule') matricule: string,
    @Query('semaine') semaine: number,
    @Query('annee') annee: string,
  ): Promise<EmploiTemps[]> {
    return this.modulesService.findEdtByEtudiant(matricule, semaine, annee);
  }

  @Patch('emploi-temps/:id/valider')
  @Roles(UserRole.CHEF_DEPARTEMENT)
  @ApiOperation({ summary: 'Valider un emploi du temps' })
  async validerEdt(@Param('id') id: number): Promise<EmploiTemps> {
    return this.modulesService.validerEdt(id);
  }
}
