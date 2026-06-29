import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { EtudiantsModule } from './modules/etudiants/etudiants.module';
import { EnseignantsModule } from './modules/enseignants/enseignants.module';
import { NotesModule } from './modules/notes/notes.module';
import { ModulesEnsModule } from './modules/modules-ens/modules-ens.module';
import { CongesModule } from './modules/conges/conges.module';
import { PaiementsModule } from './modules/paiements/paiements.module';
import { BibliothequeModule } from './modules/bibliotheque/bibliotheque.module';
import { InfrastructureModule } from './modules/infrastructure/infrastructure.module';
import { AuditModule } from './modules/audit/audit.module';
// import { RedisModule } from './config/redis.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DATABASE_HOST', 'localhost'),
        port: configService.get<number>('DATABASE_PORT', 3306),
        username: configService.get('DATABASE_USER', 'root'),
        password: configService.get('DATABASE_PASSWORD', ''),
        database: configService.get('DATABASE_NAME', 'enspd'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('NODE_ENV') === 'development',
        logging: configService.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    // RedisModule,
    AuthModule,
    UsersModule,
    EtudiantsModule,
    EnseignantsModule,
    NotesModule,
    ModulesEnsModule,
    CongesModule,
    PaiementsModule,
    BibliothequeModule,
    InfrastructureModule,
    AuditModule,
  ],
})
export class AppModule {}
