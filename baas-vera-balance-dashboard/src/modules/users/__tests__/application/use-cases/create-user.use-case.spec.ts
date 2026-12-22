import { CreateUserUseCase } from '../../../application/use-cases/create-user.use-case'
import { CreateUserDomainService } from '../../../domain/services/create-user.domain-service'
import { ValidateCreateUserDomainService } from '../../../domain/services/validate-create-user.domain-service'
import { UserAlreadyExistsError } from '../../../domain/errors/user.error'
import type { IUserRepository } from '../../../domain/repositories/user.repository'
import type { SendWelcomeEmailUseCase } from '../../../../emails/application/use-cases/send-welcome-email.use-case'
import { USER_ROLES } from '../../../../../constants/user-roles.constant'

describe('CreateUserUseCase', () => {
  const dto = { name: ' Ana ', email: 'ANA@example.com', password: 'secret', professional_license: ' 123 ', role: USER_ROLES.THERAPIST }
  const repository = { findByEmail: jest.fn(), create: jest.fn() }
  const hasher = { hash: jest.fn() }
  const welcome = { execute: jest.fn() }
  const useCase = new CreateUserUseCase(new CreateUserDomainService(new ValidateCreateUserDomainService()), repository as IUserRepository, hasher, welcome as unknown as SendWelcomeEmailUseCase)
  beforeEach(() => { jest.resetAllMocks(); repository.findByEmail.mockResolvedValue(null); repository.create.mockImplementation(async entity => entity); hasher.hash.mockResolvedValue('hashed'); welcome.execute.mockResolvedValue(undefined) })
  it('normaliza, guarda el hash y no devuelve password', async () => {
    const result = await useCase.execute(dto)
    expect(repository.findByEmail).toHaveBeenCalledWith('ana@example.com')
    expect(hasher.hash).toHaveBeenCalledWith('secret')
    expect(repository.create).toHaveBeenCalledWith(expect.objectContaining({ name: 'Ana', email: 'ana@example.com', password: 'hashed', professional_license: '123', gsi3pk: 'EMAIL#ana@example.com', status: 'active' }))
    expect(welcome.execute).not.toHaveBeenCalled()
    expect(result).toMatchObject({ name: 'Ana', email: 'ana@example.com', role: 'therapist', status: 'active' })
    expect(result).not.toHaveProperty('password')
  })
  it('rechaza un correo existente sin guardar ni generar hash', async () => {
    repository.findByEmail.mockResolvedValue({})
    await expect(useCase.execute(dto)).rejects.toBeInstanceOf(UserAlreadyExistsError)
    expect(hasher.hash).not.toHaveBeenCalled()
    expect(repository.create).not.toHaveBeenCalled()
    expect(welcome.execute).not.toHaveBeenCalled()
  })
  it('propaga errores de persistencia y no envia correo', async () => {
    repository.create.mockRejectedValue(new Error('database'))
    await expect(useCase.execute(dto)).rejects.toThrow('database')
    expect(welcome.execute).not.toHaveBeenCalled()
  })

})
