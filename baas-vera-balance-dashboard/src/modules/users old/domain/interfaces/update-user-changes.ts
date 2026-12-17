import type { UserRole } from '../../../../constants/user-roles.constant'

export interface UpdateUserChanges {
  name?: string
  professional_license?: string
  role?: UserRole
  email?: string
}
