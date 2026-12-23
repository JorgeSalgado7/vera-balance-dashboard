import { Module } from '@nestjs/common'
import { RecordsModule } from '../records/records.module'
import { CreateHomeworkController } from './presentation/http/controllers/create-homework.controller'
import { GetHomeworkByIdController } from './presentation/http/controllers/get-homework-by-id.controller'
import { GetHomeworksByRecordController } from './presentation/http/controllers/get-homeworks-by-record.controller'
import { UpdateHomeworkController } from './presentation/http/controllers/update-homework.controller'
import { CreateHomeworkUseCase } from './application/use-cases/create-homework.use-case'
import { GetHomeworkByIdUseCase } from './application/use-cases/get-homework-by-id.use-case'
import { GetHomeworksByRecordUseCase } from './application/use-cases/get-homeworks-by-record.use-case'
import { UpdateHomeworkUseCase } from './application/use-cases/update-homework.use-case'
import { CreateHomeworkDynamooseAdapter } from './infrastructure/persistance/adapters/create-homework-dynamoose.adapter'
import { FindHomeworkByIdDynamooseAdapter } from './infrastructure/persistance/adapters/find-homework-by-id-dynamoose.adapter'
import { FindHomeworksByRecordDynamooseAdapter } from './infrastructure/persistance/adapters/find-homeworks-by-record-dynamoose.adapter'
import { UpdateHomeworkDynamooseAdapter } from './infrastructure/persistance/adapters/update-homework-dynamoose.adapter'
import type { HomeworkRepository } from './domain/repositories/homework.repository'
@Module({
  imports: [RecordsModule],
  controllers: [CreateHomeworkController, GetHomeworksByRecordController, GetHomeworkByIdController, UpdateHomeworkController],
  providers: [CreateHomeworkUseCase, GetHomeworksByRecordUseCase, GetHomeworkByIdUseCase, UpdateHomeworkUseCase, CreateHomeworkDynamooseAdapter, FindHomeworkByIdDynamooseAdapter, FindHomeworksByRecordDynamooseAdapter, UpdateHomeworkDynamooseAdapter,
    { provide: 'HomeworkRepository', useFactory: (create: CreateHomeworkDynamooseAdapter, byId: FindHomeworkByIdDynamooseAdapter, byRecord: FindHomeworksByRecordDynamooseAdapter, update: UpdateHomeworkDynamooseAdapter): HomeworkRepository => ({ create: value => create.create(value), findById: id => byId.findById(id), findByRecord: id => byRecord.findByRecord(id), update: (value, description, now) => update.update(value, description, now) }), inject: [CreateHomeworkDynamooseAdapter, FindHomeworkByIdDynamooseAdapter, FindHomeworksByRecordDynamooseAdapter, UpdateHomeworkDynamooseAdapter] },
  ],
})
export class HomeworksModule {}
