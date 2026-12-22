import { UserTherapeuticProcessesDynamooseAdapter } from '../../../infrastructure/persistance/adapters/user-therapeutic-processes-dynamoose.adapter'
import { UserModel } from '../../../infrastructure/persistance/models/user.model'

jest.mock('../../../infrastructure/persistance/models/user.model', () => ({ UserModel: { query: jest.fn() } }))
describe('UserTherapeuticProcessesDynamooseAdapter', () => {
  it('checks all pages of the therapist index', async () => {
    const page = Object.assign([], { lastKey: { pk: 'page' } })
    const exec = jest.fn().mockResolvedValueOnce(page).mockResolvedValueOnce([{ pk: 'process' }])
    const chain = { eq: jest.fn(), using: jest.fn(), attributes: jest.fn(), limit: jest.fn(), startAt: jest.fn(), exec }
    for (const name of ['eq', 'using', 'attributes', 'limit', 'startAt'] as const) chain[name].mockReturnValue(chain)
    jest.mocked(UserModel.query).mockReturnValue(chain as never)
    await expect(new UserTherapeuticProcessesDynamooseAdapter().hasTherapeuticProcesses('user-1')).resolves.toBe(true)
    expect(chain.eq).toHaveBeenCalledWith('THERAPIST#user-1')
    expect(chain.using).toHaveBeenCalledWith('GSI3')
    expect(chain.startAt).toHaveBeenCalledWith({ pk: 'page' })
    expect(exec).toHaveBeenCalledTimes(2)
  })
  it('returns false when no process is found', async () => {
    const chain = { eq: jest.fn(), using: jest.fn(), attributes: jest.fn(), limit: jest.fn(), exec: jest.fn().mockResolvedValue([]) }
    for (const name of ['eq', 'using', 'attributes', 'limit'] as const) chain[name].mockReturnValue(chain)
    jest.mocked(UserModel.query).mockReturnValue(chain as never)
    await expect(new UserTherapeuticProcessesDynamooseAdapter().hasTherapeuticProcesses('user-1')).resolves.toBe(false)
  })
})
