import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModulesEnsService } from './modules-ens.service';
import { ModulesEnsController } from './modules-ens.controller';
import { ModuleEns } from './entities/module-ens.entity';
import { Inscription } from './entities/inscription.entity';
import { EmploiTemps } from './entities/emploi-temps.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ModuleEns, Inscription, EmploiTemps])],
  providers: [ModulesEnsService],
  controllers: [ModulesEnsController],
  exports: [ModulesEnsService],
})
export class ModulesEnsModule {}
