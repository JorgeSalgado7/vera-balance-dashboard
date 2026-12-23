import * as dynamoose from 'dynamoose'
import { FindAllTherapeuticProcessesDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-all-therapeutic-processes-dynamoose.adapter'
describe('FindAllTherapeuticProcessesDynamooseAdapter', () => {
  const query = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ query } as never) }); afterAll(() => dynamoose.aws.ddb.revert())
  it('queries GSI1 across pages', async () => {
    const key = dynamoose.aws.converter().marshall({ pk: 'next' }); query.mockResolvedValueOnce({ Items: [dynamoose.aws.converter().marshall({ pk: '1' })], LastEvaluatedKey: key }).mockResolvedValueOnce({ Items: [dynamoose.aws.converter().marshall({ pk: '2' })] })
    expect((await new FindAllTherapeuticProcessesDynamooseAdapter().findAll()).map(item => item.pk)).toEqual(['1', '2'])
    expect(query.mock.calls[0][0].IndexName).toBe('GSI1'); expect(query.mock.calls[1][0].ExclusiveStartKey).toEqual(key)
  })
})
