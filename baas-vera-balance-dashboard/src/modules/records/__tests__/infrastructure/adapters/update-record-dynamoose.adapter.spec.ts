import * as dynamoose from 'dynamoose'
import { UpdateRecordDynamooseAdapter } from '../../../infrastructure/persistance/adapters/update-record-dynamoose.adapter'
import { RecordNotFoundError, RecordUpdateConflictError } from '../../../domain/errors/record.error'
import type { RecordEntity } from '../../../domain/entities/record.entity'
describe('UpdateRecordDynamooseAdapter', () => {
  const updateItem = jest.fn(); const getItem = jest.fn(); const record = { pk: 'r', updated_at: 'old' } as RecordEntity
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ updateItem, getItem } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('writes with an optimistic concurrency condition', async () => {
    updateItem.mockResolvedValue({ Attributes: dynamoose.aws.converter().marshall({ pk: 'r', resume: 'new' }) })
    expect(await new UpdateRecordDynamooseAdapter().update(record, { resume: 'new' }, 'now')).toMatchObject({ pk: 'r', resume: 'new' })
    expect(updateItem.mock.calls[0][0].ConditionExpression).toContain('#version = :old')
  })
  it.each([[false, RecordNotFoundError], [true, RecordUpdateConflictError]])('distinguishes missing and modified records', async (exists, ErrorType) => {
    updateItem.mockRejectedValue(Object.assign(new Error(), { name: 'ConditionalCheckFailedException' })); getItem.mockResolvedValue({ Item: exists ? dynamoose.aws.converter().marshall({ pk: 'r' }) : undefined })
    await expect(new UpdateRecordDynamooseAdapter().update(record, { resume: 'new' }, 'now')).rejects.toBeInstanceOf(ErrorType)
  })
})
