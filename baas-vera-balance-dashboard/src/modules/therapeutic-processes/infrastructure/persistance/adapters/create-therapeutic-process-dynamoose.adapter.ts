import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { TherapeuticProcessEntity } from '../../../domain/entities/therapeutic-process.entity'
import type { CreateTherapeuticProcessRepository } from '../../../domain/repositories/create-therapeutic-process.repository'
import { TherapeuticProcessWriteConflictError } from '../../../domain/errors/therapeutic-process.error'
@Injectable()
export class CreateTherapeuticProcessDynamooseAdapter implements CreateTherapeuticProcessRepository {
  async create(entity: TherapeuticProcessEntity): Promise<TherapeuticProcessEntity> {
    const table = process.env.DYNAMO_TABLE_NAME!
    const converter = dynamoose.aws.converter()
    const items: any[] = [
      { ConditionCheck: { TableName: table, Key: converter.marshall({ pk: entity.therapist, sk: 'USER' }), ConditionExpression: 'attribute_exists(pk) AND #role = :role', ExpressionAttributeNames: { '#role': 'role' }, ExpressionAttributeValues: converter.marshall({ ':role': 'therapist' }) } },
      { Put: { TableName: table, Item: converter.marshall(entity), ConditionExpression: 'attribute_not_exists(pk)' } },
    ]
    for (const patientId of entity.patients) {
      items.push({ ConditionCheck: { TableName: table, Key: converter.marshall({ pk: patientId, sk: 'PATIENT' }), ConditionExpression: 'attribute_exists(pk)' } })
      items.push({ Put: { TableName: table, Item: converter.marshall({ pk: `PATIENT#${patientId}`, sk: `THERAPEUTIC_PROCESS#${entity.pk}`, created_at: entity.created_at, updated_at: entity.updated_at }), ConditionExpression: 'attribute_not_exists(pk)' } })
    }
    if (items.length > 100) throw new TherapeuticProcessWriteConflictError()
    try { await dynamoose.aws.ddb().transactWriteItems({ TransactItems: items }) }
    catch (error) { if (error instanceof Error && error.name === 'TransactionCanceledException') throw new TherapeuticProcessWriteConflictError(); throw error }
    return entity
  }
}
