export class RecordNotFoundError extends Error {
  constructor() { super('No se encontro el registro solicitado.') }
}

export class EmptyRecordUpdateError extends Error { constructor() { super('Debes proporcionar al menos un campo para actualizar.') } }
export class RecordUpdateConflictError extends Error { constructor() { super('El registro cambio durante la actualizacion.') } }
