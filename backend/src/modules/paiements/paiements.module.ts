import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaiementsService } from './paiements.service';
import { PaiementsController } from './paiements.controller';
import { Paiement } from './entities/paiement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Paiement])],
  providers: [PaiementsService],
  controllers: [PaiementsController],
})
export class PaiementsModule {}
