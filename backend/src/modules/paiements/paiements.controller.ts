import { Controller, Get, Post, Patch, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaiementsService } from './paiements.service';
import { Paiement } from './entities/paiement.entity';
import { CreatePaiementDto } from './dto/create-paiement.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Paiements')
@Controller('paiements')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class PaiementsController {
  constructor(private paiementsService: PaiementsService) {}

  @Get()
  @Roles(UserRole.COMPTABLE, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Liste des paiements' })
  async findAll(): Promise<Paiement[]> {
    return this.paiementsService.findAll();
  }

  @Get('etudiant/:matricule')
  @Roles(UserRole.COMPTABLE, UserRole.ETUDIANT, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Paiements d\'un etudiant' })
  async findByEtudiant(@Param('matricule') matricule: string): Promise<Paiement[]> {
    return this.paiementsService.findByEtudiant(matricule);
  }

  @Post()
  @Roles(UserRole.COMPTABLE, UserRole.SECRETARIAT)
  @ApiOperation({ summary: 'Enregistrer un paiement' })
  async create(@Body() createDto: CreatePaiementDto): Promise<Paiement> {
    return this.paiementsService.create(createDto);
  }

  @Patch(':id/confirmer')
  @Roles(UserRole.COMPTABLE)
  @ApiOperation({ summary: 'Confirmer un paiement' })
  async confirmer(@Param('id', ParseIntPipe) id: number): Promise<Paiement> {
    return this.paiementsService.confirmer(id);
  }
}
