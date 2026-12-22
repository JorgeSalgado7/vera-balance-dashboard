import { Test } from '@nestjs/testing'
import { PatientsModule } from '../patients.module'
import { CreatePatientUseCase } from '../application/use-cases/create-patient.use-case'
import { GetPatientsUseCase } from '../application/use-cases/get-patients.use-case'
import { GetPatientByIdUseCase } from '../application/use-cases/get-patient-by-id.use-case'
import { UpdatePatientUseCase } from '../application/use-cases/update-patient.use-case'
import { GetTherapistPatientsUseCase } from '../application/use-cases/get-therapist-patients.use-case'
import { CreatePatientDynamooseAdapter } from '../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import type { PatientRepository } from '../domain/repositories/patient.repository'
import { patient } from './fixtures/patient.fixture'

jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('PatientsModule', () => {
  it('wires each repository operation to its dedicated adapter', async () => {
    const create = jest.fn().mockResolvedValue(patient); const findAll = jest.fn().mockResolvedValue([patient])
    const findById = jest.fn().mockResolvedValue(patient); const update = jest.fn().mockResolvedValue(patient)
    const findIdsByTherapist = jest.fn().mockResolvedValue([patient.pk]); const findByIds = jest.fn().mockResolvedValue([patient])
    const module = await Test.createTestingModule({ imports: [PatientsModule] })
      .overrideProvider(CreatePatientDynamooseAdapter).useValue({ create })
      .overrideProvider(FindAllPatientsDynamooseAdapter).useValue({ findAll })
      .overrideProvider(FindPatientByIdDynamooseAdapter).useValue({ findById })
      .overrideProvider(UpdatePatientDynamooseAdapter).useValue({ update })
      .overrideProvider(FindPatientIdsByTherapistDynamooseAdapter).useValue({ findIdsByTherapist })
      .overrideProvider(FindPatientsByIdsDynamooseAdapter).useValue({ findByIds }).compile()
    const repository = module.get<PatientRepository>('PatientRepository')
    await repository.create(patient); await repository.findAll(); await repository.findById(patient.pk)
    await repository.update(patient, { name: 'Nueva' }, 'now'); await repository.findIdsByTherapist('t'); await repository.findByIds([patient.pk])
    expect(create).toHaveBeenCalledWith(patient); expect(findAll).toHaveBeenCalledTimes(1)
    expect(findById).toHaveBeenCalledWith(patient.pk); expect(update).toHaveBeenCalledWith(patient, { name: 'Nueva' }, 'now')
    expect(findIdsByTherapist).toHaveBeenCalledWith('t'); expect(findByIds).toHaveBeenCalledWith([patient.pk])
    for (const type of [CreatePatientUseCase, GetPatientsUseCase, GetPatientByIdUseCase, UpdatePatientUseCase, GetTherapistPatientsUseCase]) expect(module.get(type)).toBeDefined()
    await module.close()
  })
})
