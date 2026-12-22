import * as dynamoose from 'dynamoose'
import { CreatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { PatientNotFoundError, PatientUpdateConflictError } from '../../../domain/errors/patient.error'
import type { Patient } from '../../../domain/entities/patient.entity'

describe('create-patient-dynamoose.adapter', () => {
  const query = jest.fn(); const batchGetItem = jest.fn(); const updateItem = jest.fn(); const getItem = jest.fn(); const putItem = jest.fn()
  const marshall = (input: Record<string, unknown>) => dynamoose.aws.converter().marshall(input)
  beforeEach(() => { jest.resetAllMocks(); process.env.DYNAMO_TABLE_NAME = 'test'; dynamoose.aws.ddb.set({ query, batchGetItem, updateItem, getItem, putItem } as never) })
  afterAll(() => { dynamoose.aws.ddb.revert(); delete process.env.DYNAMO_TABLE_NAME })
  it('creates a patient with a conditional write', async () => {
    putItem.mockResolvedValue({})
    const patient = { pk: '1', sk: 'PATIENT', name: 'Ana' } as Patient
    await expect(new CreatePatientDynamooseAdapter().create(patient)).resolves.toEqual(patient)
    expect(putItem).toHaveBeenCalledWith(expect.objectContaining({ Item: marshall(patient), ConditionExpression: 'attribute_not_exists(pk)' }))
  })

})
