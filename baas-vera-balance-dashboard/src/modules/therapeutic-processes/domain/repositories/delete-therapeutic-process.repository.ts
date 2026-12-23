export interface DeleteTherapeuticProcessRepository {
  delete(id: string): Promise<void>
}
