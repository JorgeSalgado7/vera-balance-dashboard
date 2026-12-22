import { SendWelcomeEmailUseCase } from '../application/use-cases/send-welcome-email.use-case'
import type { SendEmailResendService } from '../infrastructure/services/send-email-resend.service'

describe('SendWelcomeEmailUseCase', () => {
  it('envia el correo a la direccion registrada', async () => {
    const sender = { send: jest.fn().mockResolvedValue(undefined) }
    await new SendWelcomeEmailUseCase(sender as unknown as SendEmailResendService).execute('ana@example.com', 'Ana')
    expect(sender.send).toHaveBeenCalledWith('ana@example.com', 'Bienvenido a Vera Balance', expect.stringContaining('Ana'))
  })
})
