import { IsString, IsOptional, IsDateString, IsInt } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateEnseignantDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  nom?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  prenom?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  grade?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  specialite?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  date_embauche?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  solde_conges?: number;
}
