import * as dynamoose from 'dynamoose'
import { FindRecordByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-record-by-id-dynamoose.adapter'
describe('FindRecordByIdDynamooseAdapter', () => {
  const getItem = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ getItem } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('queries the RECORD primary key and maps the result', async () => {
    getItem.mockResolvedValue({ Item: dynamoose.aws.converter().marshall({ pk: 'r', sk: 'RECORD' }) })
    await expect(new FindRecordByIdDynamooseAdapter().findById('r')).resolves.toMatchObject({ pk: 'r', sk: 'RECORD' })
    expect(getItem).toHaveBeenCalledWith(expect.objectContaining({ Key: dynamoose.aws.converter().marshall({ pk: 'r', sk: 'RECORD' }) }))
  })
  it('returns null for an absent item', async () => {
    getItem.mockResolvedValue({}); await expect(new FindRecordByIdDynamooseAdapter().findById('r')).resolves.toBeNull()
  })
})
