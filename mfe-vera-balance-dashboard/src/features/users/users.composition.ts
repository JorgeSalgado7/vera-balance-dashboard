import { ListUsersUseCase } from './application/use-cases/list-users.use-case'
import { ListUsersAdapter } from './infrastructure/adapters/list-users.adapter'
import { GetUserUseCase } from './application/use-cases/get-user.use-case'
import { GetUserAdapter } from './infrastructure/adapters/get-user.adapter'
import { CreateUserUseCase } from './application/use-cases/create-user.use-case'
import { CreateUserAdapter } from './infrastructure/adapters/create-user.adapter'
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case'
import { UpdateUserAdapter } from './infrastructure/adapters/update-user.adapter'
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case'
import { DeleteUserAdapter } from './infrastructure/adapters/delete-user.adapter'
import { UpdateUserStatusUseCase } from './application/use-cases/update-user-status.use-case'
import { UpdateUserStatusAdapter } from './infrastructure/adapters/update-user-status.adapter'
import { ChangeUserPasswordUseCase } from './application/use-cases/change-user-password.use-case'
import { ChangeUserPasswordAdapter } from './infrastructure/adapters/change-user-password.adapter'

export const listUsers = new ListUsersUseCase(new ListUsersAdapter())
export const getUser = new GetUserUseCase(new GetUserAdapter())
export const createUser = new CreateUserUseCase(new CreateUserAdapter())
export const updateUser = new UpdateUserUseCase(new UpdateUserAdapter())
export const deleteUser = new DeleteUserUseCase(new DeleteUserAdapter())
export const updateUserStatus = new UpdateUserStatusUseCase(new UpdateUserStatusAdapter())
export const changeUserPassword = new ChangeUserPasswordUseCase(new ChangeUserPasswordAdapter())
