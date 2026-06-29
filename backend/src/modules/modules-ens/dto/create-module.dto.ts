import { IsString, IsOptional, IsInt, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateModuleDto {
  @ApiProperty({ example: 'GL401' })
  @IsString()
  code_module: string;

  @ApiProperty({ example: 'Genie Logiciel Avance' })
  @IsString()
  libelle: string;

  @ApiPropertyOptional({ default: 4 })
  @IsOptional()
  @IsInt()
  credits?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  semestre?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  id_departement?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  id_enseignant?: number;

  @ApiPropertyOptional({ default: 100 })
  @IsOptional()
  @IsInt()
  capacite_max?: number;
}
