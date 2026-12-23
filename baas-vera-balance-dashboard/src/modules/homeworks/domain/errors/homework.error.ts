export class HomeworkNotFoundError extends Error { constructor() { super('No se encontro la tarea solicitada.') } }
export class EmptyHomeworkUpdateError extends Error { constructor() { super('Debes proporcionar al menos un campo para actualizar.') } }
export class HomeworkUpdateConflictError extends Error { constructor() { super('La tarea cambio durante la actualizacion.') } }
