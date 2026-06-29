import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnseignantsService } from './enseignants.service';
import { EnseignantsController } from './enseignants.controller';
import { Enseignant } from './entities/enseignant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Enseignant])],
  providers: [EnseignantsService],
  controllers: [EnseignantsController],
  exports: [EnseignantsService],
})
export class EnseignantsModule {}
