import { DeleteUserDynamooseAdapter } from '../../../infrastructure/persistance/adapters/delete-user-dynamoose.adapter'
import { UserModel } from '../../../infrastructure/persistance/models/user.model'
import { UserNotFoundError, UserDeletionConflictError } from '../../../domain/errors/user.error'
import { UserEntity } from '../../../domain/entities/user.entity'

jest.mock('../../../infrastructure/persistance/models/user.model', () => ({ UserModel: { delete: jest.fn(), get: jest.fn() } }))
describe('DeleteUserDynamooseAdapter', () => {
  const user = Object.assign(new UserEntity(), { pk: 'user-1', updated_at: '2026-01-01' })
  const adapter = new DeleteUserDynamooseAdapter()
  beforeEach(() => jest.resetAllMocks())
  it('deletes the user with a condition', async () => {
    await adapter.delete(user)
    expect(UserModel.delete).toHaveBeenCalledWith({ pk: 'user-1', sk: 'USER' }, { condition: expect.anything() })
  })
  it.each([[null, UserNotFoundError], [{ pk: 'user-1' }, UserDeletionConflictError]])('distinguishes concurrent deletion from modification', async (current, error) => {
    const conditional = Object.assign(new Error('condition'), { name: 'ConditionalCheckFailedException' })
    jest.mocked(UserModel.delete).mockRejectedValue(conditional)
    jest.mocked(UserModel.get).mockResolvedValue(current as never)
    await expect(adapter.delete(user)).rejects.toBeInstanceOf(error)
    expect(UserModel.get).toHaveBeenCalledWith({ pk: 'user-1', sk: 'USER' }, { consistent: true })
  })
  it('propagates unrelated errors', async () => {
    const error = new Error('database')
    jest.mocked(UserModel.delete).mockRejectedValue(error)
    await expect(adapter.delete(user)).rejects.toBe(error)
  })
})
