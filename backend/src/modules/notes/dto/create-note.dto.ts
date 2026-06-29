import { IsString, IsNumber, IsEnum, Min, Max, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NoteType } from '../entities/note.entity';

export class CreateNoteDto {
  @ApiProperty({ example: '21G12345' })
  @IsString()
  matricule: string;

  @ApiProperty({ example: 'GL401' })
  @IsString()
  code_module: string;

  @ApiProperty({ example: 15.5, minimum: 0, maximum: 20 })
  @IsNumber()
  @Min(0)
  @Max(20)
  valeur: number;

  @ApiProperty({ enum: NoteType, default: NoteType.CC })
  @IsEnum(NoteType)
  type: NoteType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  id_enseignant?: number;
}
