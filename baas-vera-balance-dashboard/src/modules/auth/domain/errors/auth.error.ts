export class InvalidCredentialsError extends Error { constructor() { super('Credenciales invalidas.') } }
export class InvalidRefreshTokenError extends Error { constructor() { super('Token de renovacion invalido.') } }
export class InvalidRecoveryError extends Error { constructor() { super('El codigo de recuperacion es invalido o ha vencido.') } }
