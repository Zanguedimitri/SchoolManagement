import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BibliothequeService } from './bibliotheque.service';
import { Ouvrage } from './entities/ouvrage.entity';
import { CreateOuvrageDto } from './dto/create-ouvrage.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Bibliotheque')
@Controller('bibliotheque')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class BibliothequeController {
  constructor(private bibliothequeService: BibliothequeService) {}

  @Get()
  @ApiOperation({ summary: 'Catalogue des ouvrages' })
  async findAll(@Query('search') search?: string): Promise<Ouvrage[]> {
    return this.bibliothequeService.findAll(search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail d\'un ouvrage' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Ouvrage> {
    return this.bibliothequeService.findOne(id);
  }

  @Post()
  @Roles(UserRole.BIBLIOTHECAIRE, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Ajouter un ouvrage' })
  async create(@Body() createDto: CreateOuvrageDto): Promise<Ouvrage> {
    return this.bibliothequeService.create(createDto);
  }

  @Patch(':id')
  @Roles(UserRole.BIBLIOTHECAIRE, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Modifier un ouvrage' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: Partial<CreateOuvrageDto>,
  ): Promise<Ouvrage> {
    return this.bibliothequeService.update(id, updateDto);
  }

  @Delete(':id')
  @Roles(UserRole.BIBLIOTHECAIRE, UserRole.ADMIN_SYSTEME)
  @ApiOperation({ summary: 'Supprimer un ouvrage' })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.bibliothequeService.delete(id);
  }
}
