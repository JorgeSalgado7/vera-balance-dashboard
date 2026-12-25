export type UserRole = 'admin' | 'therapist'
export type UserStatus = 'active' | 'inactive'

export interface User {
  id: string
  name: string
  email: string
  professionalLicense: string
  role: UserRole
  status: UserStatus
  createdAt: string
  updatedAt: string
}

export interface CreateUserInput { name: string; email: string; password: string; professionalLicense: string; role: UserRole }
export interface UpdateUserInput { name: string; email?: string; professionalLicense: string; role?: UserRole }
export interface ChangePasswordInput { currentPassword: string; password: string; confirmation: string }
