jest.mock('dynamoose', () => ({
  Schema: jest.fn().mockImplementation(function (definition, options) { return { definition, options } }),
  model: jest.fn().mockReturnValue({ name: 'user-model' }),
  type: { NULL: 'NULL' },
}))
import { Schema, model } from 'dynamoose'
import { UserModel } from '../../../infrastructure/persistance/models/user.model'
import { USER_ROLE_VALUES } from '../../../../../constants/user-roles.constant'

describe('UserModel schema', () => {
  it('defines primary keys, indexes and the recovery attributes on the configured model', () => {
    const [definition, options] = jest.mocked(Schema).mock.calls[0] as unknown as [Record<string, any>, Record<string, unknown>]
    expect(definition.pk).toMatchObject({ hashKey: true }); expect(definition.sk).toMatchObject({ rangeKey: true })
    expect(definition.gsi1pk.index).toMatchObject({ name: 'GSI1', rangeKey: 'gsi1sk' })
    expect(definition.gsi3pk.index).toMatchObject({ name: 'GSI3', rangeKey: 'gsi3sk' })
    expect(definition.password_recovery_code_hash.type).toBe(String)
    expect(definition.password_recovery_expires_at.type).toBe(String)
    expect(definition.role.enum).toEqual(USER_ROLE_VALUES)
    expect(options.timestamps).toBe(false)
    expect(model).toHaveBeenCalledTimes(1); expect(UserModel).toEqual({ name: 'user-model' })
  })
})
