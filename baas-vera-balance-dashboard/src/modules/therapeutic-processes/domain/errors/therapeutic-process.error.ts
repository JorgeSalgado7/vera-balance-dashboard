export class InvalidTherapyTypeError extends Error {
  readonly field = 'therapy_type'
  constructor() { super('El tipo de terapia no existe en el catalogo.') }
}

export class DuplicateProcessPatientsError extends Error {
  readonly field = 'patients'
  constructor() { super('No se puede incluir al mismo paciente mas de una vez.') }
}

export class InvalidPatientCountError extends Error {
  readonly field = 'patients'
  constructor() { super('La cantidad de pacientes no corresponde al tipo de terapia.') }
}

export class InvalidChildPatientError extends Error {
  readonly field = 'patients'
  constructor() { super('La terapia infantil requiere un paciente menor de edad con tutor y sin telefono propio.') }
}

export class TherapeuticProcessNotFoundError extends Error {
  constructor() { super('No se encontro el proceso terapeutico solicitado.') }
}
export class TherapeuticProcessRelatedDataError extends Error {
  constructor() { super('No se encontraron los datos relacionados con el proceso terapeutico.') }
}

export class InvalidProcessTherapistError extends Error { constructor() { super('El usuario indicado no es terapeuta.') } }
export class ProcessPatientNotFoundError extends Error { constructor() { super('No se encontro uno de los pacientes indicados.') } }
export class TherapeuticProcessWriteConflictError extends Error { constructor() { super('Los datos relacionados cambiaron durante la operacion.') } }

