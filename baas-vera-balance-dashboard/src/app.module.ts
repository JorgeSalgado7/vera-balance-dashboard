//* Nest
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

//* Infrastructure
import './infrastructure/dynamoose/dynamoose.config';
import { LoggerModule } from './shared/logger/logger.module';

//* Modules
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { PatientsModule } from './modules/patients/patients.module';
import { TherapyTypesModule } from './modules/therapy-types/therapy-types.module';
import { RecordsModule } from './modules/records/records.module';
import { HomeworksModule } from './modules/homeworks/homeworks.module';
import { TherapeuticProcessesModule } from './modules/therapeutic-processes/therapeutic-processes.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule,
    UsersModule,
    AuthModule,
    PatientsModule,
    TherapyTypesModule,
    RecordsModule,
    HomeworksModule,
    TherapeuticProcessesModule,

  ],
})
export class AppModule {}
