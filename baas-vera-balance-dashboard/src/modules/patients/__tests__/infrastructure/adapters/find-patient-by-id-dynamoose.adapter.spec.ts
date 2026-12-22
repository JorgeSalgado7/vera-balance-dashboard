import * as dynamoose from 'dynamoose'
import { CreatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { PatientNotFoundError, PatientUpdateConflictError } from '../../../domain/errors/patient.error'
import type { Patient } from '../../../domain/entities/patient.entity'

describe('find-patient-by-id-dynamoose.adapter', () => {
  const query = jest.fn(); const batchGetItem = jest.fn(); const updateItem = jest.fn(); const getItem = jest.fn(); const putItem = jest.fn()
  const marshall = (input: Record<string, unknown>) => dynamoose.aws.converter().marshall(input)
  beforeEach(() => { jest.resetAllMocks(); process.env.DYNAMO_TABLE_NAME = 'test'; dynamoose.aws.ddb.set({ query, batchGetItem, updateItem, getItem, putItem } as never) })
  afterAll(() => { dynamoose.aws.ddb.revert(); delete process.env.DYNAMO_TABLE_NAME })
  it('retrieves a patient by its primary key', async () => {
    getItem.mockResolvedValue({ Item: marshall({ pk: '1', sk: 'PATIENT' }) })
    await expect(new FindPatientByIdDynamooseAdapter().findById('1')).resolves.toMatchObject({ pk: '1' })
    expect(getItem).toHaveBeenCalledWith(expect.objectContaining({ Key: marshall({ pk: '1', sk: 'PATIENT' }) }))
    getItem.mockResolvedValue({})
    await expect(new FindPatientByIdDynamooseAdapter().findById('missing')).resolves.toBeNull()
  })

})
