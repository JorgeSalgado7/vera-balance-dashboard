import * as dynamoose from 'dynamoose'
import { CreatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { PatientNotFoundError, PatientUpdateConflictError } from '../../../domain/errors/patient.error'
import type { Patient } from '../../../domain/entities/patient.entity'

describe('update-patient-dynamoose.adapter', () => {
  const query = jest.fn(); const batchGetItem = jest.fn(); const updateItem = jest.fn(); const getItem = jest.fn(); const putItem = jest.fn()
  const marshall = (input: Record<string, unknown>) => dynamoose.aws.converter().marshall(input)
  beforeEach(() => { jest.resetAllMocks(); process.env.DYNAMO_TABLE_NAME = 'test'; dynamoose.aws.ddb.set({ query, batchGetItem, updateItem, getItem, putItem } as never) })
  afterAll(() => { dynamoose.aws.ddb.revert(); delete process.env.DYNAMO_TABLE_NAME })
  it('updates patient fields under an optimistic concurrency condition', async () => {
    updateItem.mockResolvedValue({ Attributes: marshall({ pk: '1', sk: 'PATIENT', name: 'Nueva', updated_at: 'new' }) })
    await expect(new UpdatePatientDynamooseAdapter().update({ pk: '1', updated_at: 'old' } as Patient, { name: 'Nueva' }, 'new')).resolves.toMatchObject({ name: 'Nueva' })
    expect(updateItem.mock.calls[0][0]).toMatchObject({ ConditionExpression: 'attribute_exists(#pk) AND #version = :old', ReturnValues: 'ALL_NEW' })
  })
  it.each([[false, PatientNotFoundError], [true, PatientUpdateConflictError]])('distinguishes missing and concurrently modified patients', async (exists, error) => {
    updateItem.mockRejectedValue(Object.assign(new Error(), { name: 'ConditionalCheckFailedException' }))
    getItem.mockResolvedValue({ Item: exists ? marshall({ pk: '1' }) : undefined })
    await expect(new UpdatePatientDynamooseAdapter().update({ pk: '1', updated_at: 'old' } as Patient, { name: 'New' }, 'new')).rejects.toBeInstanceOf(error)
    expect(getItem.mock.calls[0][0].ConsistentRead).toBe(true)
    expect(updateItem.mock.calls[0][0].ConditionExpression).toContain('#version = :old')
  })
})
