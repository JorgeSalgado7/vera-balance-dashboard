import { Test } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import request from 'supertest'
import { DeleteUserController } from '../../../../presentation/http/controllers/delete-user.controller'
import { DeleteUserUseCase } from '../../../../application/use-cases/delete-user.use-case'
import { UserNotFoundError, UserHasTherapeuticProcessesError } from '../../../../domain/errors/user.error'
import { HttpProblemFilter } from '../../../../../../shared/http-problem/http-problem.filter'

describe('DELETE /users/:userId', () => {
  let app: INestApplication
  const execute = jest.fn()
  beforeAll(async () => {
    const module = await Test.createTestingModule({ controllers: [DeleteUserController], providers: [{ provide: DeleteUserUseCase, useValue: { execute } }] }).compile()
    app = module.createNestApplication()
    app.useGlobalFilters(new HttpProblemFilter())
    await app.init()
  })
  beforeEach(() => jest.resetAllMocks())
  afterAll(async () => { await app.close() })
  it('returns 204', async () => {
    await request(app.getHttpServer()).delete('/users/user-1').expect(204)
    expect(execute).toHaveBeenCalledWith('user-1')
  })
  it.each([[new UserNotFoundError(), 404], [new UserHasTherapeuticProcessesError(), 409]])('translates domain errors', async (error, status) => {
    execute.mockRejectedValue(error)
    const result = await request(app.getHttpServer()).delete('/users/user-1').expect(status)
    expect(result.body).toMatchObject({ status, instance: '/users/user-1' })
  })
})
