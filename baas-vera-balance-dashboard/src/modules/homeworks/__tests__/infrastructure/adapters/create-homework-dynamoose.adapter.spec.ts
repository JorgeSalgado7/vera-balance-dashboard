import * as dynamoose from 'dynamoose'
import { CreateHomeworkDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-homework-dynamoose.adapter'
describe('CreateHomeworkDynamooseAdapter', () => {
  const operation = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ transactWriteItems: operation } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('uses the documented operation and keys', async () => {
    operation.mockResolvedValue({}); const adapter = new CreateHomeworkDynamooseAdapter()
    await adapter.create({ pk: 'h', sk: 'HOME_WORK', record: 'r', therapeutic_process: 'p' } as never)
    expect(operation.mock.calls[0][0].TransactItems[0].ConditionCheck.Key).toEqual(dynamoose.aws.converter().marshall({ pk: 'r', sk: 'RECORD' }))
  })
})
