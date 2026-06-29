import { Controller, Get, Post, Patch, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EnseignantsService } from './enseignants.service';
import { Enseignant } from './entities/enseignant.entity';
import { CreateEnseignantDto } from './dto/create-enseignant.dto';
import { UpdateEnseignantDto } from './dto/update-enseignant.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Enseignants')
@Controller('enseignants')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class EnseignantsController {
  constructor(private enseignantsService: EnseignantsService) {}

  @Get()
  @ApiOperation({ summary: 'Liste des enseignants' })
  async findAll(): Promise<Enseignant[]> {
    return this.enseignantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail d\'un enseignant' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Enseignant> {
    return this.enseignantsService.findOne(id);
  }

  @Post()
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.RH)
  @ApiOperation({ summary: 'Creer un enseignant' })
  async create(@Body() createDto: CreateEnseignantDto): Promise<Enseignant> {
    return this.enseignantsService.create(createDto);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN_SYSTEME, UserRole.RH)
  @ApiOperation({ summary: 'Modifier un enseignant' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEnseignantDto,
  ): Promise<Enseignant> {
    return this.enseignantsService.update(id, updateDto);
  }

  @Get(':id/charge-horaire')
  @ApiOperation({ summary: 'Charge horaire d\'un enseignant' })
  async getChargeHoraire(@Param('id', ParseIntPipe) id: number): Promise<any> {
    return this.enseignantsService.getChargeHoraire(id);
  }
}
