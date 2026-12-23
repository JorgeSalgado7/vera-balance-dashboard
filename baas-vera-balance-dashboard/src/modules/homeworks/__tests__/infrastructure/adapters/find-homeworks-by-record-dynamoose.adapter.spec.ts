import * as dynamoose from 'dynamoose'
import { FindHomeworksByRecordDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-homeworks-by-record-dynamoose.adapter'
describe('FindHomeworksByRecordDynamooseAdapter', () => {
  const operation = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ query: operation } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('uses the documented operation and keys', async () => {
    operation.mockResolvedValue({}); const adapter = new FindHomeworksByRecordDynamooseAdapter()
    await adapter.findByRecord('r')
    expect(operation.mock.calls[0][0]).toMatchObject({ IndexName: 'GSI2', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': 'RECORD#r', ':prefix': 'HOME_WORK#' }) })
  })
})
