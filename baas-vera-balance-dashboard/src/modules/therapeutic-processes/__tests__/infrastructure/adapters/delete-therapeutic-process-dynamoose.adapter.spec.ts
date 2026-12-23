import * as dynamoose from 'dynamoose'
import { DeleteTherapeuticProcessDynamooseAdapter } from '../../../infrastructure/persistance/adapters/delete-therapeutic-process-dynamoose.adapter'
import { TherapeuticProcessNotFoundError } from '../../../domain/errors/therapeutic-process.error'

describe('DeleteTherapeuticProcessDynamooseAdapter', () => {
  const deleteItem = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ deleteItem } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())

  it('deletes only the process item with an existence condition', async () => {
    deleteItem.mockResolvedValue({})
    await new DeleteTherapeuticProcessDynamooseAdapter().delete('p')
    expect(deleteItem).toHaveBeenCalledTimes(1)
    expect(deleteItem).toHaveBeenCalledWith({
      TableName: process.env.DYNAMO_TABLE_NAME,
      Key: dynamoose.aws.converter().marshall({ pk: 'p', sk: 'THERAPEUTIC_PROCESS' }),
      ConditionExpression: 'attribute_exists(#pk)',
      ExpressionAttributeNames: { '#pk': 'pk' },
    })
  })

  it('reports a missing process', async () => {
    const error = new Error('missing'); error.name = 'ConditionalCheckFailedException'
    deleteItem.mockRejectedValue(error)
    await expect(new DeleteTherapeuticProcessDynamooseAdapter().delete('p')).rejects.toBeInstanceOf(TherapeuticProcessNotFoundError)
  })

  it('propagates other database errors', async () => {
    const error = new Error('database unavailable')
    deleteItem.mockRejectedValue(error)
    await expect(new DeleteTherapeuticProcessDynamooseAdapter().delete('p')).rejects.toBe(error)
  })
})
