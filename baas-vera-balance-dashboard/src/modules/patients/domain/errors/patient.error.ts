export class PatientNotFoundError extends Error { constructor() { super('No se encontro el paciente solicitado.') } }
export class PatientUpdateConflictError extends Error { constructor() { super('El paciente cambio durante la actualizacion.') } }
export class EmptyPatientUpdateError extends Error { constructor() { super('Debes proporcionar al menos un campo para actualizar.') } }
export class TherapistNotFoundError extends Error { constructor() { super('No se encontro el terapeuta solicitado.') } }
