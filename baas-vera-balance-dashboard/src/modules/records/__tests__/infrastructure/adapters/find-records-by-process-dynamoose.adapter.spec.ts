import * as dynamoose from 'dynamoose'
import { FindRecordsByProcessDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-records-by-process-dynamoose.adapter'
describe('FindRecordsByProcessDynamooseAdapter', () => {
  const query = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ query } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('queries GSI2 and processes all pages', async () => {
    const key = dynamoose.aws.converter().marshall({ pk: 'next' })
    query.mockResolvedValueOnce({ Items: [dynamoose.aws.converter().marshall({ pk: '1' })], LastEvaluatedKey: key }).mockResolvedValueOnce({ Items: [dynamoose.aws.converter().marshall({ pk: '2' })] })
    expect((await new FindRecordsByProcessDynamooseAdapter().findByProcess('p')).map(item => item.pk)).toEqual(['1', '2'])
    expect(query.mock.calls[0][0]).toMatchObject({ IndexName: 'GSI2', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': 'THERAPEUTIC_PROCESS#p', ':prefix': 'RECORD#' }) })
    expect(query.mock.calls[1][0].ExclusiveStartKey).toEqual(key)
  })
})
