import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CongesService } from './conges.service';
import { CongesController } from './conges.controller';
import { DemandeConge } from './entities/demande-conge.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DemandeConge])],
  providers: [CongesService],
  controllers: [CongesController],
  exports: [CongesService],
})
export class CongesModule {}
