import { IsString, IsOptional, IsInt, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SalleType } from '../entities/salle.entity';

export class CreateSalleDto {
  @ApiProperty({ example: 'Salle A101' })
  @IsString()
  nom: string;

  @ApiPropertyOptional({ default: 30 })
  @IsOptional()
  @IsInt()
  capacite?: number;

  @ApiPropertyOptional({ enum: SalleType })
  @IsOptional()
  @IsEnum(SalleType)
  type?: SalleType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  localisation?: string;
}
