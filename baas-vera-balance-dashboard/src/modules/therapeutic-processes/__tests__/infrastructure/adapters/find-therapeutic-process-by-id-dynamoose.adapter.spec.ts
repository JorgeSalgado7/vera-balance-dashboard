import * as dynamoose from 'dynamoose'
import { FindTherapeuticProcessByIdDynamooseAdapter } from '../../../infrastructure/persistance/adapters/find-therapeutic-process-by-id-dynamoose.adapter'
describe('FindTherapeuticProcessByIdDynamooseAdapter', () => {
  const getItem = jest.fn()
  beforeEach(() => { jest.resetAllMocks(); dynamoose.aws.ddb.set({ getItem } as never) })
  afterAll(() => dynamoose.aws.ddb.revert())
  it('reads a process by the documented key', async () => {
    getItem.mockResolvedValue({ Item: dynamoose.aws.converter().marshall({ pk: 'p', sk: 'THERAPEUTIC_PROCESS' }) })
    expect(await new FindTherapeuticProcessByIdDynamooseAdapter().findById('p')).toMatchObject({ pk: 'p' })
    expect(getItem).toHaveBeenCalledWith(expect.objectContaining({ Key: dynamoose.aws.converter().marshall({ pk: 'p', sk: 'THERAPEUTIC_PROCESS' }) }))
  })
  it('returns null for an absent item', async () => { getItem.mockResolvedValue({}); expect(await new FindTherapeuticProcessByIdDynamooseAdapter().findById('p')).toBeNull() })
})
