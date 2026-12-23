import * as dynamoose from 'dynamoose'
import { FindTherapeuticProcessesByPatientDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-therapeutic-processes-by-patient-dynamoose.adapter'
describe('FindTherapeuticProcessesByPatientDynamooseAdapter', () => {
  const query = jest.fn(); const batchGetItem = jest.fn(); const previous = process.env.DYNAMO_TABLE_NAME
  beforeEach(() => { jest.resetAllMocks(); process.env.DYNAMO_TABLE_NAME = 'test'; dynamoose.aws.ddb.set({ query, batchGetItem } as never) })
  afterAll(() => { dynamoose.aws.ddb.revert(); if (previous === undefined) delete process.env.DYNAMO_TABLE_NAME; else process.env.DYNAMO_TABLE_NAME = previous })
  it('queries relations and batch loads processes', async () => {
    query.mockResolvedValue({ Items: [dynamoose.aws.converter().marshall({ sk: 'THERAPEUTIC_PROCESS#p' })] })
    batchGetItem.mockResolvedValue({ Responses: { test: [dynamoose.aws.converter().marshall({ pk: 'p' })] } })
    expect(await new FindTherapeuticProcessesByPatientDynamooseAdapter().findByPatient('a')).toEqual([{ pk: 'p' }])
    expect(query.mock.calls[0][0].ExpressionAttributeValues).toEqual(dynamoose.aws.converter().marshall({ ':pk': 'PATIENT#a', ':prefix': 'THERAPEUTIC_PROCESS#' }))
    expect(batchGetItem.mock.calls[0][0].RequestItems.test.Keys).toEqual([dynamoose.aws.converter().marshall({ pk: 'p', sk: 'THERAPEUTIC_PROCESS' })])
  })
})
