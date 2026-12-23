import * as dynamoose from 'dynamoose'
import { FindHomeworkByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-homework-by-id-dynamoose.adapter'
describe('FindHomeworkByIdDynamooseAdapter', () => {
  const operation = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ getItem: operation } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('uses the documented operation and keys', async () => {
    operation.mockResolvedValue({}); const adapter = new FindHomeworkByIdDynamooseAdapter()
    await adapter.findById('h')
    expect(operation.mock.calls[0][0].Key).toEqual(dynamoose.aws.converter().marshall({ pk: 'h', sk: 'HOME_WORK' }))
  })
})
