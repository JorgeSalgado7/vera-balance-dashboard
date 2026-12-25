
export interface DeleteUserRepository {
  execute(id: string): Promise<void>
}
