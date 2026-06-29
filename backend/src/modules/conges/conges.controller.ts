import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CongesService } from './conges.service';
import { DemandeConge, CongeStatut } from './entities/demande-conge.entity';
import { CreateCongeDto } from './dto/create-conge.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Conges')
@Controller('conges')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class CongesController {
  constructor(private congesService: CongesService) {}

  @Get()
  @Roles(UserRole.RH, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Liste des demandes de conges' })
  async findAll(@Query('statut') statut?: CongeStatut): Promise<DemandeConge[]> {
    return this.congesService.findAll(statut);
  }

  @Get('enseignant/:id')
  @ApiOperation({ summary: 'Conges d\'un enseignant' })
  async findByEnseignant(@Param('id') id: number): Promise<DemandeConge[]> {
    return this.congesService.findByEnseignant(id);
  }

  @Post()
  @Roles(UserRole.ENSEIGNANT, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Soumettre une demande de conge' })
  async create(@Body() createDto: CreateCongeDto): Promise<DemandeConge> {
    return this.congesService.create(createDto);
  }

  @Patch(':id/approuver')
  @Roles(UserRole.RH, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Approuver une demande' })
  async approuver(
    @Param('id') id: number,
    @Body('commentaire') commentaire?: string,
  ): Promise<DemandeConge> {
    return this.congesService.approuver(id, commentaire);
  }

  @Patch(':id/refuser')
  @Roles(UserRole.RH, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Refuser une demande' })
  async refuser(
    @Param('id') id: number,
    @Body('commentaire') commentaire: string,
  ): Promise<DemandeConge> {
    return this.congesService.refuser(id, commentaire);
  }
}
