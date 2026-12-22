export interface ITokenService {
  issue(id: string): Promise<{ access_token: string; refresh_token: string }>
  verifyRefresh(token: string): Promise<string>
}
