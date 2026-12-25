import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Login } from '../features/auth/pages/Login'
import { LoginUseCase } from '../features/auth/application/use-cases/login.use-case'
import { LoginAdapter } from '../features/auth/infrastructure/adapters/login.adapter'
import { PasswordRecovery } from '../features/auth/pages/PasswordRecovery'
import { ResetPassword } from '../features/auth/pages/ResetPassword'
import { RequestPasswordRecoveryUseCase } from '../features/auth/application/use-cases/request-password-recovery.use-case'
import { ResetPasswordUseCase } from '../features/auth/application/use-cases/reset-password.use-case'
import { RequestPasswordRecoveryAdapter } from '../features/auth/infrastructure/adapters/request-password-recovery.adapter'
import { ResetPasswordAdapter } from '../features/auth/infrastructure/adapters/reset-password.adapter'
import { Dashboard } from '../features/dashboard/pages/Dashboard'
import { Processes } from '../features/therapeutic-processes/pages/Processes'
import { CreateProcess } from '../features/therapeutic-processes/pages/CreateProcess'
import { ProcessDetail } from '../features/therapeutic-processes/pages/ProcessDetail'
import { Patients } from '../features/patients/pages/Patients'
import { PatientForm } from '../features/patients/pages/PatientForm'
import { PatientDetail } from '../features/patients/pages/PatientDetail'
import { Users } from '../features/users/pages/Users'
import { UserForm } from '../features/users/pages/UserForm'
import { ChangeUserPassword } from '../features/users/pages/ChangeUserPassword'

const loginUseCase = new LoginUseCase(new LoginAdapter())
const requestRecovery = new RequestPasswordRecoveryUseCase(new RequestPasswordRecoveryAdapter())
const resetPassword = new ResetPasswordUseCase(new ResetPasswordAdapter())

export const PageRouter = () => (
  <BrowserRouter>
    <Routes>

			{/** AUTH */}
      <Route path="/" element={<Login loginUseCase={loginUseCase} />} />
      <Route path="/forgot-password" element={<PasswordRecovery requestRecovery={requestRecovery} />} />
      <Route path="/reset-password" element={<ResetPassword requestRecovery={requestRecovery} resetPassword={resetPassword} />} />
    
			{/** AUTH */}
			<Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/processes" element={<Processes />} />
      <Route path="/dashboard/processes/new" element={<CreateProcess />} />
      <Route path="/dashboard/processes/:processId" element={<ProcessDetail />} />
      <Route path="/dashboard/patients" element={<Patients />} />
      <Route path="/dashboard/patients/new" element={<Navigate to="/dashboard/patients" replace />} />
      <Route path="/dashboard/patients/:patientId" element={<PatientDetail />} />
      <Route path="/dashboard/patients/:patientId/edit" element={<PatientForm />} />
      <Route path="/dashboard/users" element={<Users />} />
      <Route path="/dashboard/users/new" element={<UserForm />} />
      <Route path="/dashboard/users/:userId/edit" element={<UserForm />} />
      <Route path="/dashboard/users/:userId/password" element={<ChangeUserPassword />} />

		</Routes>
  </BrowserRouter>
)
