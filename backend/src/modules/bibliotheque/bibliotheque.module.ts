import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BibliothequeService } from './bibliotheque.service';
import { BibliothequeController } from './bibliotheque.controller';
import { Ouvrage } from './entities/ouvrage.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ouvrage])],
  providers: [BibliothequeService],
  controllers: [BibliothequeController],
})
export class BibliothequeModule {}
