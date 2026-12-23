import * as dynamoose from 'dynamoose'
import { UpdateHomeworkDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-homework-dynamoose.adapter'
describe('UpdateHomeworkDynamooseAdapter', () => {
  const operation = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ updateItem: operation } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('uses the documented operation and keys', async () => {
    operation.mockResolvedValue({ Attributes: dynamoose.aws.converter().marshall({ pk: 'h' }) }); const adapter = new UpdateHomeworkDynamooseAdapter()
    await adapter.update({ pk: 'h', updated_at: 'old' } as never, 'new', 'now')
    expect(operation.mock.calls[0][0].ConditionExpression).toContain('#updated = :old')
  })
})
