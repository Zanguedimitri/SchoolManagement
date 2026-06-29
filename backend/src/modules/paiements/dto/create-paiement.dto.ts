import { IsString, IsNumber, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaiementType } from '../entities/paiement.entity';

export class CreatePaiementDto {
  @ApiProperty({ example: '21G12345' })
  @IsString()
  matricule: string;

  @ApiProperty({ example: 150000 })
  @IsNumber()
  montant: number;

  @ApiPropertyOptional({ enum: PaiementType })
  @IsOptional()
  @IsEnum(PaiementType)
  type?: PaiementType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  methode_paiement?: string;
}
