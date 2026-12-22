import * as dynamoose from 'dynamoose'
import { CreatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-patient-dynamoose.adapter'
import { FindPatientByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-by-id-dynamoose.adapter'
import { FindAllPatientsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-all-patients-dynamoose.adapter'
import { FindPatientIdsByTherapistDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patient-ids-by-therapist-dynamoose.adapter'
import { FindPatientsByIdsDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-patients-by-ids-dynamoose.adapter'
import { UpdatePatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-patient-dynamoose.adapter'
import { PatientNotFoundError, PatientUpdateConflictError } from '../../../domain/errors/patient.error'
import type { Patient } from '../../../domain/entities/patient.entity'

describe('find-patients-by-ids-dynamoose.adapter', () => {
  const query = jest.fn(); const batchGetItem = jest.fn(); const updateItem = jest.fn(); const getItem = jest.fn(); const putItem = jest.fn()
  const marshall = (input: Record<string, unknown>) => dynamoose.aws.converter().marshall(input)
  beforeEach(() => { jest.resetAllMocks(); process.env.DYNAMO_TABLE_NAME = 'test'; dynamoose.aws.ddb.set({ query, batchGetItem, updateItem, getItem, putItem } as never) })
  afterAll(() => { dynamoose.aws.ddb.revert(); delete process.env.DYNAMO_TABLE_NAME })
  it('retries unprocessed batch keys and partitions at 100', async () => {
    batchGetItem.mockImplementation(async request => {
      const keys = request.RequestItems.test.Keys
      if (batchGetItem.mock.calls.length === 1) return { Responses: { test: [marshall({ pk: '0' })] }, UnprocessedKeys: { test: { Keys: [keys[1]] } } }
      return { Responses: { test: keys } }
    })
    const ids = Array.from({ length: 101 }, (_, i) => `${i}`)
    const result = await new FindPatientsByIdsDynamooseAdapter().findByIds(ids)
    expect(batchGetItem.mock.calls.map(call => call[0].RequestItems.test.Keys.length)).toEqual([100, 1, 1])
    expect(result.map(item => item.pk)).toEqual(['0', '1', '100'])
  })
  it('fails rather than dropping persistently unprocessed keys', async () => {
    batchGetItem.mockImplementation(async request => ({ UnprocessedKeys: request.RequestItems }))
    await expect(new FindPatientsByIdsDynamooseAdapter().findByIds(['1'])).rejects.toThrow('Unable to retrieve all patients')
    expect(batchGetItem).toHaveBeenCalledTimes(6)
  })

})
