//* Nest
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

//* Infrastructure
import './infrastructure/dynamoose/dynamoose.config';
import { LoggerModule } from './shared/logger/logger.module';

//* Modules




@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule,

  ],
})
export class AppModule {}
