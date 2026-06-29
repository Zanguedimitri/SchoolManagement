import { IsEmail, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '../../users/entities/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'user@enspd.com', description: 'Email utilisateur' })
  @IsEmail({}, { message: 'Veuillez fournir un email valide' })
  email: string;

  @ApiProperty({ example: 'password123', description: 'Mot de passe (min 8 caracteres)' })
  @IsString()
  @MinLength(8, { message: 'Le mot de passe doit contenir au moins 8 caracteres' })
  mot_de_passe: string;

  @ApiPropertyOptional({ example: 'Doe', description: 'Nom' })
  @IsOptional()
  @IsString()
  nom?: string;

  @ApiPropertyOptional({ example: 'John', description: 'Prenom' })
  @IsOptional()
  @IsString()
  prenom?: string;

  @ApiPropertyOptional({ example: 'ETUDIANT', description: 'Role utilisateur', enum: UserRole })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
