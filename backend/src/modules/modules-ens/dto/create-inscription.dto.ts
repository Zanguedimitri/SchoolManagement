import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInscriptionDto {
  @ApiProperty({ example: '21G12345' })
  @IsString()
  matricule: string;

  @ApiProperty({ example: 'GL401' })
  @IsString()
  code_module: string;
}
