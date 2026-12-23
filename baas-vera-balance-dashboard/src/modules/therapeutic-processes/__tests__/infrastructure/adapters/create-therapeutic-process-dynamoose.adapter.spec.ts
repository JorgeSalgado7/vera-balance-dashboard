import * as dynamoose from 'dynamoose'
import { CreateTherapeuticProcessDynamooseAdapter } from '../../../infrastructure/persistance/adapters/create-therapeutic-process-dynamoose.adapter'
import { TherapeuticProcessWriteConflictError } from '../../../domain/errors/therapeutic-process.error'
import type { TherapeuticProcessEntity } from '../../../domain/entities/therapeutic-process.entity'
describe('CreateTherapeuticProcessDynamooseAdapter', () => {
  const transactWriteItems = jest.fn(); const process = { pk: 'p', sk: 'THERAPEUTIC_PROCESS', therapist: 't', patients: ['a'], created_at: 'c', updated_at: 'u' } as TherapeuticProcessEntity
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ transactWriteItems } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('writes the process and its relation atomically with existence checks', async () => {
    transactWriteItems.mockResolvedValue({}); await expect(new CreateTherapeuticProcessDynamooseAdapter().create(process)).resolves.toBe(process)
    const items = transactWriteItems.mock.calls[0][0].TransactItems
    expect(items).toHaveLength(4)
    expect(items[3].Put.Item).toEqual(dynamoose.aws.converter().marshall({ pk: 'PATIENT#a', sk: 'THERAPEUTIC_PROCESS#p', created_at: 'c', updated_at: 'u' }))
  })
  it('rejects transactions above the DynamoDB operation limit', async () => {
    await expect(new CreateTherapeuticProcessDynamooseAdapter().create({ ...process, patients: Array.from({ length: 50 }, (_, i) => `${i}`) })).rejects.toBeInstanceOf(TherapeuticProcessWriteConflictError)
    expect(transactWriteItems).not.toHaveBeenCalled()
  })
})
