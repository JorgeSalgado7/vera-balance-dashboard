export interface IVerifyPasswordService { verify(value: string, encoded: string): Promise<boolean> }
