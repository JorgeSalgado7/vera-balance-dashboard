import * as dynamoose from 'dynamoose'
import { CreateRecordDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-record-dynamoose.adapter'
import type { RecordEntity } from '../../../domain/entities/record.entity'
describe('CreateRecordDynamooseAdapter', () => {
  const transactWriteItems = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ transactWriteItems } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('uses a transaction with a process condition and a conditional put', async () => {
    transactWriteItems.mockResolvedValue({}); const record = { pk: 'r', sk: 'RECORD', therapeutic_process: 'p' } as RecordEntity
    await expect(new CreateRecordDynamooseAdapter().create(record)).resolves.toBe(record)
    const items = transactWriteItems.mock.calls[0][0].TransactItems
    expect(items[0].ConditionCheck.Key).toEqual(dynamoose.aws.converter().marshall({ pk: 'p', sk: 'THERAPEUTIC_PROCESS' }))
    expect(items[1].Put).toMatchObject({ Item: dynamoose.aws.converter().marshall(record), ConditionExpression: 'attribute_not_exists(pk)' })
  })
})
