import { UPDATE_USER_FIELDS } from '../../../domain/constants/update-user-fields.constant'
describe('UPDATE_USER_FIELDS', () => {
  it('permits the documented update fields only', () => expect([...UPDATE_USER_FIELDS].sort()).toEqual(['email', 'name', 'professional_license', 'role']))
})
