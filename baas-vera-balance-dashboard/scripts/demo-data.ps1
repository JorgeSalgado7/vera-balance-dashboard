param([string]$BaseUrl = 'http://localhost:3000')
$ErrorActionPreference = 'Stop'
$uri = [uri]$BaseUrl
if ($uri.Scheme -ne 'http' -or $uri.Host -notin @('localhost', '127.0.0.1', '::1')) { throw 'Solo se admite el backend local por HTTP.' }
$base = $BaseUrl.TrimEnd('/')
$tag = [guid]::NewGuid().ToString('N').Substring(0, 8)
$password = 'Demo-' + [guid]::NewGuid().ToString('N').Substring(0, 16) + '!'
$email = "admin.demo.$tag@example.com"
$created = [System.Collections.Generic.List[string]]::new()
$failed = $false
function New-DemoItem([string]$Path, [hashtable]$Payload) {
  $body = ConvertTo-Json -InputObject $Payload -Depth 10 -Compress
  Invoke-RestMethod -Uri "$base$Path" -Method Post -ContentType 'application/json; charset=utf-8' -Body ([System.Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 20
}
try {
  $admin = New-DemoItem '/users' @{ name='Admin Demo'; email=$email; password=$password; professional_license='DEMO-ADMIN'; role='admin' }
  $created.Add("Administrador: $($admin.id)")
  $therapist = New-DemoItem '/users' @{ name='Laura Martínez Demo'; email="terapeuta.demo.$tag@example.com"; password=$password; professional_license='DEMO-12345'; role='therapist' }
  $created.Add("Terapeuta: $($therapist.id)")
  $patient = New-DemoItem '/patients' @{ name='Ana Ejemplo'; birthday='1992-05-14'; phone_number='5550101001'; gender='Femenino'; educational_level='Universidad'; occupation='Diseñadora'; marital_status='Soltero'; religion='Ninguna'; address='Calle de ejemplo 100'; guardian=$null; partner_data=$null }
  $created.Add("Paciente: $($patient.id)")
  $patient2 = New-DemoItem '/patients' @{ name='Carlos Ejemplo'; birthday='1989-09-20'; phone_number='5550101002'; gender='Masculino'; educational_level='Preparatoria'; occupation='Docente'; marital_status='Casado'; religion='Ninguna'; address='Avenida de ejemplo 25'; guardian=$null; partner_data=$null }
  $created.Add("Paciente: $($patient2.id)")
  $process = New-DemoItem '/therapeutic-processes' @{ therapy_type='individual'; therapist=$therapist.id; patients=@($patient.id); is_first_time=$true; consultation_reason='Ejemplo ficticio de motivo de consulta.'; goals='Ejemplo ficticio de objetivos terapéuticos.'; status='active' }
  $created.Add("Proceso: $($process.id)")
  $record = New-DemoItem '/records' @{ session_date='2026-12-15T16:00:00.000Z'; attendance='attended'; resume='Sesión de ejemplo con información ficticia.'; tools='Registro de emociones.'; therapeutic_process=$process.id }
  $created.Add("Sesión: $($record.id)")
  $task = New-DemoItem '/homeworks' @{ description='Ejemplo: registrar emociones durante la semana.'; record=$record.id }
  $created.Add("Tarea: $($task.id)")
  $login = New-DemoItem '/auth/login' @{ email=$email; password=$password }
  if ($login.user.id -ne $admin.id) { throw 'La respuesta de login no corresponde al usuario creado.' }
  Write-Host 'Datos ficticios creados y acceso verificado.'
} catch {
  Write-Error "La carga se interrumpió: $($_.Exception.Message)" -ErrorAction Continue
  $failed = $true
} finally {
  if ($created.Count -gt 0) {
    Write-Host "Correo: $email"
    Write-Host "Contraseña: $password"
    $created | ForEach-Object { Write-Host $_ }
  }
}

if ($failed) { exit 1 }

