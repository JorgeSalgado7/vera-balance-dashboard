import { Module } from '@nestjs/common'
import { UsersModule } from '../users/users.module'
import { CreatePatientController } from './presentation/http/controllers/create-patient.controller'
import { GetPatientsController } from './presentation/http/controllers/get-patients.controller'
import { GetPatientByIdController } from './presentation/http/controllers/get-patient-by-id.controller'
import { UpdatePatientController } from './presentation/http/controllers/update-patient.controller'
import { GetTherapistPatientsController } from './presentation/http/controllers/get-therapist-patients.controller'
import { FindPatientsByIdsUseCase } from './application/use-cases/find-patients-by-ids.use-case'
import { CreatePatientUseCase } from './application/use-cases/create-patient.use-case'
import { GetPatientsUseCase } from './application/use-cases/get-patients.use-case'
import { GetPatientByIdUseCase } from './application/use-cases/get-patient-by-id.use-case'
import { UpdatePatientUseCase } from './application/use-cases/update-patient.use-case'
import { GetTherapistPatientsUseCase } from './application/use-cases/get-therapist-patients.use-case'
import { CreatePatientDynamooseAdapter } from './infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from './infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from './infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from './infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from './infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from './infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import type { PatientRepository } from './domain/repositories/patient.repository'
@Module({
  imports: [UsersModule],
  controllers: [CreatePatientController, GetPatientsController, GetTherapistPatientsController, GetPatientByIdController, UpdatePatientController],
  providers: [FindPatientsByIdsUseCase, CreatePatientUseCase, GetPatientsUseCase, GetPatientByIdUseCase, UpdatePatientUseCase, GetTherapistPatientsUseCase,
    CreatePatientDynamooseAdapter, FindAllPatientsDynamooseAdapter, FindPatientByIdDynamooseAdapter, UpdatePatientDynamooseAdapter, FindPatientIdsByTherapistDynamooseAdapter, FindPatientsByIdsDynamooseAdapter,
    { provide: 'PatientRepository', useFactory: (create: CreatePatientDynamooseAdapter, all: FindAllPatientsDynamooseAdapter, byId: FindPatientByIdDynamooseAdapter, update: UpdatePatientDynamooseAdapter, ids: FindPatientIdsByTherapistDynamooseAdapter, batch: FindPatientsByIdsDynamooseAdapter): PatientRepository => ({
      create: patient => create.create(patient), findAll: () => all.findAll(), findById: id => byId.findById(id), update: (patient, changes, time) => update.update(patient, changes, time), findIdsByTherapist: id => ids.findIdsByTherapist(id), findByIds: values => batch.findByIds(values),
    }), inject: [CreatePatientDynamooseAdapter, FindAllPatientsDynamooseAdapter, FindPatientByIdDynamooseAdapter, UpdatePatientDynamooseAdapter, FindPatientIdsByTherapistDynamooseAdapter, FindPatientsByIdsDynamooseAdapter] },
  ],
  exports: [FindPatientsByIdsUseCase, GetPatientByIdUseCase],
})
export class PatientsModule {}
