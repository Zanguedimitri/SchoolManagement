import { IsString, IsDateString, IsOptional, IsInt, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CongeType } from '../entities/demande-conge.entity';

export class CreateCongeDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  id_enseignant: number;

  @ApiProperty({ example: '2025-01-15' })
  @IsDateString()
  date_debut: string;

  @ApiProperty({ example: '2025-01-25' })
  @IsDateString()
  date_fin: string;

  @ApiPropertyOptional({ enum: CongeType })
  @IsOptional()
  @IsEnum(CongeType)
  type?: CongeType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  motif?: string;
}
