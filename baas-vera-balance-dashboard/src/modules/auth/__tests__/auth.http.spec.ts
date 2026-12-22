import { INestApplication, ValidationPipe } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { AuthModule } from '../auth.module'
import { FindUserByEmailUseCase } from '../../users/application/use-cases/find-user-by-email.use-case'
import { GetUserByIdUseCase } from '../../users/application/use-cases/get-user-by-id.use-case'
import { SetUserPasswordRecoveryUseCase } from '../../users/application/use-cases/set-user-password-recovery.use-case'
import { ResetUserPasswordUseCase } from '../../users/application/use-cases/reset-user-password.use-case'
import { SendRecoveryEmailUseCase } from '../../emails/application/use-cases/send-recovery-email.use-case'
import { ScryptPasswordHasher } from '../infrastructure/services/scrypt-password-hasher'
import { HttpProblemFilter } from '../../../shared/http-problem/http-problem.filter'

jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('Auth HTTP', () => {
  let app: INestApplication
  let passwordHash: string
  const find = jest.fn()
  const get = jest.fn()
  const set = jest.fn()
  const reset = jest.fn()
  const send = jest.fn()
  const user = { id: 'user-1', name: 'Ana', email: 'ana@example.com', role: 'therapist', status: 'active' }
  beforeAll(async () => {
    process.env.JWT_ACCESS_SECRET = 'test-access-secret'
    process.env.JWT_REFRESH_SECRET = 'test-refresh-secret'
    passwordHash = await new ScryptPasswordHasher().hash('password')
    const module = await Test.createTestingModule({ imports: [AuthModule] })
      .overrideProvider(FindUserByEmailUseCase).useValue({ execute: find })
      .overrideProvider(GetUserByIdUseCase).useValue({ execute: get })
      .overrideProvider(SetUserPasswordRecoveryUseCase).useValue({ execute: set })
      .overrideProvider(ResetUserPasswordUseCase).useValue({ execute: reset })
      .overrideProvider(SendRecoveryEmailUseCase).useValue({ execute: send })
      .compile()
    app = module.createNestApplication()
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
    app.useGlobalFilters(new HttpProblemFilter())
    await app.init()
  })
  beforeEach(() => { jest.resetAllMocks(); find.mockResolvedValue({ ...user, password: passwordHash }); get.mockResolvedValue(user); set.mockResolvedValue(true); reset.mockResolvedValue(true); send.mockResolvedValue(undefined) })
  afterAll(async () => { await app.close(); delete process.env.JWT_ACCESS_SECRET; delete process.env.JWT_REFRESH_SECRET })
  it('logs in, refreshes and logs out', async () => {
    const login = await request(app.getHttpServer()).post('/auth/login').send({ email: user.email, password: 'password' }).expect(200)
    expect(login.body.user).toEqual({ id: user.id, name: user.name, email: user.email, role: user.role })
    const refresh = await request(app.getHttpServer()).post('/auth/refresh').send({ refresh_token: login.body.refresh_token }).expect(200)
    expect(refresh.body).toEqual({ access_token: expect.any(String), refresh_token: expect.any(String) })
    await request(app.getHttpServer()).post('/auth/refresh').send({ refresh_token: login.body.access_token }).expect(401)
    await request(app.getHttpServer()).post('/auth/logout').expect(204)
  })
  it('rejects invalid credentials and malformed input', async () => {
    await request(app.getHttpServer()).post('/auth/login').send({ email: user.email, password: 'wrong' }).expect(401)
    await request(app.getHttpServer()).post('/auth/login').send({ email: 'invalid', password: 'x' }).expect(400)
  })
  it('returns the same recovery response regardless of account existence', async () => {
    find.mockResolvedValue(null)
    const missing = await request(app.getHttpServer()).post('/auth/forgot-password').send({ email: user.email }).expect(200)
    find.mockResolvedValue({ ...user, password: passwordHash })
    const existing = await request(app.getHttpServer()).post('/auth/forgot-password').send({ email: user.email }).expect(200)
    expect(existing.body).toEqual(missing.body)
  })
  it('consumes a valid recovery code and rejects a consumed code', async () => {
    const hash = await new ScryptPasswordHasher().hash('012345')
    find.mockResolvedValue({ ...user, password: passwordHash, password_recovery_code_hash: hash, password_recovery_expires_at: new Date(Date.now() + 60000).toISOString() })
    const dto = { email: user.email, code: '012345', password: 'new-password', password_confirmation: 'new-password' }
    await request(app.getHttpServer()).post('/auth/forgot-password/reset').send(dto).expect(200)
    expect(reset).toHaveBeenCalledWith(expect.objectContaining({ userId: user.id, codeHash: hash }))
    reset.mockResolvedValue(false)
    await request(app.getHttpServer()).post('/auth/forgot-password/reset').send(dto).expect(400)
  })
})
