import { IsString, IsInt, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SeanceType, EdtStatut } from '../entities/emploi-temps.entity';

export class CreateEdtDto {
  @ApiProperty({ example: 'GL401' })
  @IsString()
  code_module: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  id_salle?: number;

  @ApiProperty({ example: 'LUNDI' })
  @IsString()
  jour: string;

  @ApiProperty({ example: '08:00' })
  @IsString()
  heure_debut: string;

  @ApiProperty({ example: '10:00' })
  @IsString()
  heure_fin: string;

  @ApiPropertyOptional({ enum: SeanceType })
  @IsOptional()
  @IsEnum(SeanceType)
  type_seance?: SeanceType;

  @ApiProperty({ example: 1 })
  @IsInt()
  semaine: number;

  @ApiProperty({ example: '2024-2025' })
  @IsString()
  annee_academique: string;
}
