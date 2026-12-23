import { DeleteTherapeuticProcessUseCase } from './application/use-cases/delete-therapeutic-process.use-case'
import { DeleteTherapeuticProcessController } from './presentation/http/controllers/delete-therapeutic-process.controller'
import { DeleteTherapeuticProcessDynamooseAdapter } from './infrastructure/persistance/adapters/delete-therapeutic-process-dynamoose.adapter'
import { ResolveTherapeuticProcessService } from './application/services/resolve-therapeutic-process.service'
import { GetTherapeuticProcessesUseCase } from './application/use-cases/get-therapeutic-processes.use-case'
import { GetTherapeuticProcessesByPatientUseCase } from './application/use-cases/get-therapeutic-processes-by-patient.use-case'
import { GetTherapeuticProcessesController } from './presentation/http/controllers/get-therapeutic-processes.controller'
import { GetTherapeuticProcessesByPatientController } from './presentation/http/controllers/get-therapeutic-processes-by-patient.controller'
import { FindAllTherapeuticProcessesDynamooseAdapter } from './infrastructure/persistance/adapters/find-all-therapeutic-processes-dynamoose.adapter'
import { FindTherapeuticProcessesByPatientDynamooseAdapter } from './infrastructure/persistance/adapters/find-therapeutic-processes-by-patient-dynamoose.adapter'
import { Module } from '@nestjs/common'
import { CreateTherapeuticProcessUseCase } from './application/use-cases/create-therapeutic-process.use-case'
import { CreateTherapeuticProcessController } from './presentation/http/controllers/create-therapeutic-process.controller'
import { CreateTherapeuticProcessDynamooseAdapter } from './infrastructure/persistance/adapters/create-therapeutic-process-dynamoose.adapter'
import { ValidateTherapyParticipantsDomainService } from './domain/services/validate-therapy-participants.domain-service'
import { UsersModule } from '../users/users.module'
import { PatientsModule } from '../patients/patients.module'
import { TherapyTypesModule } from '../therapy-types/therapy-types.module'
import { GetTherapeuticProcessByIdUseCase } from './application/use-cases/get-therapeutic-process-by-id.use-case'
import { FindTherapeuticProcessByIdDynamooseAdapter } from './infrastructure/persistance/adapters/find-therapeutic-process-by-id-dynamoose.adapter'
import { GetTherapeuticProcessByIdController } from './presentation/http/controllers/get-therapeutic-process-by-id.controller'
@Module({
  imports: [UsersModule, PatientsModule, TherapyTypesModule],
  controllers: [DeleteTherapeuticProcessController, CreateTherapeuticProcessController, GetTherapeuticProcessesController, GetTherapeuticProcessesByPatientController, GetTherapeuticProcessByIdController],
  providers: [DeleteTherapeuticProcessUseCase, DeleteTherapeuticProcessDynamooseAdapter, { provide: 'DeleteTherapeuticProcessRepository', useExisting: DeleteTherapeuticProcessDynamooseAdapter }, GetTherapeuticProcessesUseCase, GetTherapeuticProcessesByPatientUseCase, FindAllTherapeuticProcessesDynamooseAdapter, FindTherapeuticProcessesByPatientDynamooseAdapter, { provide: 'FindAllTherapeuticProcessesRepository', useExisting: FindAllTherapeuticProcessesDynamooseAdapter }, { provide: 'FindTherapeuticProcessesByPatientRepository', useExisting: FindTherapeuticProcessesByPatientDynamooseAdapter }, ResolveTherapeuticProcessService, CreateTherapeuticProcessUseCase, CreateTherapeuticProcessDynamooseAdapter, ValidateTherapyParticipantsDomainService, { provide: 'CreateTherapeuticProcessRepository', useExisting: CreateTherapeuticProcessDynamooseAdapter }, GetTherapeuticProcessByIdUseCase, FindTherapeuticProcessByIdDynamooseAdapter, { provide: 'FindTherapeuticProcessByIdRepository', useExisting: FindTherapeuticProcessByIdDynamooseAdapter }],
  exports: [GetTherapeuticProcessByIdUseCase],
})
export class TherapeuticProcessesModule {}
