import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { InfrastructureService } from './infrastructure.service';
import { Salle } from './entities/salle.entity';
import { CreateSalleDto } from './dto/create-salle.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Infrastructure')
@Controller('salles')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class InfrastructureController {
  constructor(private infrastructureService: InfrastructureService) {}

  @Get()
  @ApiOperation({ summary: 'Liste des salles' })
  async findAll(@Query('type') type?: string): Promise<Salle[]> {
    return this.infrastructureService.findAll(type);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail d\'une salle' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Salle> {
    return this.infrastructureService.findOne(id);
  }

  @Post()
  @Roles(UserRole.RESP_INFRA, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Creer une salle' })
  async create(@Body() createDto: CreateSalleDto): Promise<Salle> {
    return this.infrastructureService.create(createDto);
  }

  @Patch(':id')
  @Roles(UserRole.RESP_INFRA, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Modifier une salle' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: Partial<CreateSalleDto>,
  ): Promise<Salle> {
    return this.infrastructureService.update(id, updateDto);
  }

  @Get(':id/disponibilite')
  @ApiOperation({ summary: 'Verifier disponibilite' })
  async checkDisponibilite(
    @Param('id', ParseIntPipe) id: number,
    @Query('jour') jour: string,
    @Query('heureDebut') heureDebut: string,
    @Query('heureFin') heureFin: string,
  ): Promise<{ disponible: boolean }> {
    const disponible = await this.infrastructureService.checkDisponibilite(id, jour, heureDebut, heureFin);
    return { disponible };
  }
}
