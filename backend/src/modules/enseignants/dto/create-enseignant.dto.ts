import { IsString, IsEmail, IsOptional, IsDateString, IsInt } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEnseignantDto {
  @ApiProperty({ example: 'Doe' })
  @IsString()
  nom: string;

  @ApiProperty({ example: 'John' })
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'john.doe@enspd.com' })
  @IsEmail()
  email: string;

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
  id_departement?: number;
}
