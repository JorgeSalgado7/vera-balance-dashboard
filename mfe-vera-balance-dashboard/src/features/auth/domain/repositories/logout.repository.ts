export interface LogoutRepository {
  execute(): Promise<void>
}
