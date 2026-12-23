import { Module } from '@nestjs/common'
import { TherapeuticProcessesModule } from '../therapeutic-processes/therapeutic-processes.module'
import { CreateRecordController } from './presentation/http/controllers/create-record.controller'
import { GetRecordsByProcessController } from './presentation/http/controllers/get-records-by-process.controller'
import { UpdateRecordController } from './presentation/http/controllers/update-record.controller'
import { CreateRecordUseCase } from './application/use-cases/create-record.use-case'
import { GetRecordsByProcessUseCase } from './application/use-cases/get-records-by-process.use-case'
import { UpdateRecordUseCase } from './application/use-cases/update-record.use-case'
import { CreateRecordDynamooseAdapter } from './infrastructure/persistance/adapters/create-record-dynamoose.adapter'
import { FindRecordsByProcessDynamooseAdapter } from './infrastructure/persistance/adapters/find-records-by-process-dynamoose.adapter'
import { UpdateRecordDynamooseAdapter } from './infrastructure/persistance/adapters/update-record-dynamoose.adapter'
import { GetRecordByIdUseCase } from './application/use-cases/get-record-by-id.use-case'
import { FindRecordByIdDynamooseAdapter } from './infrastructure/persistance/adapters/find-record-by-id-dynamoose.adapter'
import { GetRecordByIdController } from './presentation/http/controllers/get-record-by-id.controller'
@Module({
  imports: [TherapeuticProcessesModule],
  controllers: [CreateRecordController, GetRecordsByProcessController, GetRecordByIdController, UpdateRecordController],
  providers: [CreateRecordUseCase, GetRecordsByProcessUseCase, UpdateRecordUseCase, CreateRecordDynamooseAdapter, FindRecordsByProcessDynamooseAdapter, UpdateRecordDynamooseAdapter,
    { provide: 'CreateRecordRepository', useExisting: CreateRecordDynamooseAdapter },
    { provide: 'FindRecordsByProcessRepository', useExisting: FindRecordsByProcessDynamooseAdapter },
    { provide: 'UpdateRecordRepository', useExisting: UpdateRecordDynamooseAdapter },
    GetRecordByIdUseCase, FindRecordByIdDynamooseAdapter, { provide: 'FindRecordByIdRepository', useExisting: FindRecordByIdDynamooseAdapter }],
  exports: [GetRecordByIdUseCase],
})
export class RecordsModule {}
