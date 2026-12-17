//* Nest
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

//* Infrastructure
import './infrastructure/dynamoose/dynamoose.config';
import { LoggerModule } from './shared/logger/logger.module';
import { UsersModule } from './modules/users/users.module';

//* Modules




@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule,
    UsersModule,

  ],
})
export class AppModule {}
