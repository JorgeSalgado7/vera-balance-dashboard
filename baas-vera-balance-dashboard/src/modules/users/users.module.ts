import { Module } from '@nestjs/common'
import { PasswordModule } from '../auth/password.module'
import { EmailsModule } from '../emails/emails.module'
import { CreateUserController } from './presentation/http/controllers/create-user.controller'
import { CreateUserUseCase } from './application/use-cases/create-user.use-case'
import { CreateUserDomainService } from './domain/services/create-user.domain-service'
import { ValidateCreateUserDomainService } from './domain/services/validate-create-user.domain-service'
import { CreateUserDynamooseAdapter } from './infrastructure/persistance/adapters/create-user-dynamoose.adapter'
import { FindUserByEmailDynamooseAdapter } from './infrastructure/persistance/adapters/find-user-by-email-dynamoose.adapter'
import { GetUsersController } from './presentation/http/controllers/get-users.controller'
import { GetUserByIdController } from './presentation/http/controllers/get-user-by-id.controller'
import { GetUsersUseCase } from './application/use-cases/get-users.use-case'
import { GetUserByIdUseCase } from './application/use-cases/get-user-by-id.use-case'
import { FindAllUsersDynamooseAdapter } from './infrastructure/persistance/adapters/find-all-users-dynamoose.adapter'
import { FindUserByIdDynamooseAdapter } from './infrastructure/persistance/adapters/find-user-by-id-dynamoose.adapter'
import { UpdateUserController } from './presentation/http/controllers/update-user.controller'
import { DeleteUserController } from './presentation/http/controllers/delete-user.controller'
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case'
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case'
import { UpdateUserDomainService } from './domain/services/update-user.domain-service'
import { UpdateUserDynamooseAdapter } from './infrastructure/persistance/adapters/update-user-dynamoose.adapter'
import { DeleteUserDynamooseAdapter } from './infrastructure/persistance/adapters/delete-user-dynamoose.adapter'
import { UserTherapeuticProcessesDynamooseAdapter } from './infrastructure/persistance/adapters/user-therapeutic-processes-dynamoose.adapter'
import { FindUserByEmailUseCase } from './application/use-cases/find-user-by-email.use-case'
import { SetUserPasswordRecoveryUseCase } from './application/use-cases/set-user-password-recovery.use-case'
import { ResetUserPasswordUseCase } from './application/use-cases/reset-user-password.use-case'
import { ValidateChangeUserPasswordDomainService } from './domain/services/validate-change-user-password.domain-service'
import { SetUserPasswordRecoveryDynamooseAdapter } from './infrastructure/persistance/adapters/set-user-password-recovery-dynamoose.adapter'
import { ResetUserPasswordDynamooseAdapter } from './infrastructure/persistance/adapters/reset-user-password-dynamoose.adapter'
import type { IHashPasswordService } from '../auth/domain/services/hash-password.service'
import type { IUserRepository } from './domain/repositories/user.repository'

@Module({
  imports: [PasswordModule, EmailsModule],
  controllers: [CreateUserController, GetUsersController, GetUserByIdController, UpdateUserController, DeleteUserController],
  providers: [
    ValidateCreateUserDomainService,
    ValidateChangeUserPasswordDomainService,
    SetUserPasswordRecoveryDynamooseAdapter,
    ResetUserPasswordDynamooseAdapter,
    { provide: FindUserByEmailUseCase, useFactory: (repository: IUserRepository) => new FindUserByEmailUseCase(repository), inject: ['IUserRepository'] },
    { provide: SetUserPasswordRecoveryUseCase, useFactory: (repository: IUserRepository) => new SetUserPasswordRecoveryUseCase(repository), inject: ['IUserRepository'] },
    { provide: ResetUserPasswordUseCase, useFactory: (domain: ValidateChangeUserPasswordDomainService, hasher: IHashPasswordService, repository: IUserRepository) => new ResetUserPasswordUseCase(domain, hasher, repository), inject: [ValidateChangeUserPasswordDomainService, 'IHashPasswordService', 'IUserRepository'] },
    { provide: CreateUserDomainService, useFactory: (validate: ValidateCreateUserDomainService) => new CreateUserDomainService(validate), inject: [ValidateCreateUserDomainService] },
    CreateUserDynamooseAdapter,
    FindUserByEmailDynamooseAdapter,
    FindAllUsersDynamooseAdapter,
    FindUserByIdDynamooseAdapter,
    UpdateUserDomainService,
    UpdateUserDynamooseAdapter,
    DeleteUserDynamooseAdapter,
    UserTherapeuticProcessesDynamooseAdapter,
    { provide: UpdateUserUseCase, useFactory: (domain: UpdateUserDomainService, repository: IUserRepository) => new UpdateUserUseCase(domain, repository), inject: [UpdateUserDomainService, 'IUserRepository'] },
    { provide: DeleteUserUseCase, useFactory: (repository: IUserRepository) => new DeleteUserUseCase(repository), inject: ['IUserRepository'] },
    { provide: GetUsersUseCase, useFactory: (repository: IUserRepository) => new GetUsersUseCase(repository), inject: ['IUserRepository'] },
    { provide: GetUserByIdUseCase, useFactory: (repository: IUserRepository) => new GetUserByIdUseCase(repository), inject: ['IUserRepository'] },
    { provide: 'IUserRepository', useFactory: (createAdapter: CreateUserDynamooseAdapter, findAdapter: FindUserByEmailDynamooseAdapter, findAllAdapter: FindAllUsersDynamooseAdapter, findByIdAdapter: FindUserByIdDynamooseAdapter, updateAdapter: UpdateUserDynamooseAdapter, deleteAdapter: DeleteUserDynamooseAdapter, processesAdapter: UserTherapeuticProcessesDynamooseAdapter, setAdapter: SetUserPasswordRecoveryDynamooseAdapter, resetAdapter: ResetUserPasswordDynamooseAdapter): IUserRepository => ({ create: entity => createAdapter.create(entity), findByEmail: email => findAdapter.findByEmail(email), findAll: () => findAllAdapter.findAll(), findById: id => findByIdAdapter.findById(id), update: (user, changes, updatedAt) => updateAdapter.update(user, changes, updatedAt), delete: user => deleteAdapter.delete(user), hasTherapeuticProcesses: id => processesAdapter.hasTherapeuticProcesses(id), set: (input, at) => setAdapter.set(input, at), reset: (input, at) => resetAdapter.reset(input, at) }), inject: [CreateUserDynamooseAdapter, FindUserByEmailDynamooseAdapter, FindAllUsersDynamooseAdapter, FindUserByIdDynamooseAdapter, UpdateUserDynamooseAdapter, DeleteUserDynamooseAdapter, UserTherapeuticProcessesDynamooseAdapter, SetUserPasswordRecoveryDynamooseAdapter, ResetUserPasswordDynamooseAdapter] },
    CreateUserUseCase,
  ],
  exports: [CreateUserUseCase, GetUsersUseCase, GetUserByIdUseCase, UpdateUserUseCase, DeleteUserUseCase, FindUserByEmailUseCase, SetUserPasswordRecoveryUseCase, ResetUserPasswordUseCase],
})
export class UsersModule {}
