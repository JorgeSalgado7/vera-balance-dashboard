import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { Patient } from '../../../domain/entities/patient.entity'
import type { PatientChanges } from '../../../domain/repositories/patient.repository'
import { PatientNotFoundError, PatientUpdateConflictError } from '../../../domain/errors/patient.error'
@Injectable()
export class UpdatePatientDynamooseAdapter {
  async update(patient: Patient, changes: PatientChanges, updatedAt: string): Promise<Patient> {
    const names: Record<string, string> = { '#pk': 'pk', '#version': 'updated_at' }
    const values: Record<string, unknown> = { ':old': patient.updated_at }
    const sets = Object.entries({ ...changes, updated_at: updatedAt }).map(([key, value], i) => { names[`#f${i}`] = key; values[`:v${i}`] = value; return `#f${i} = :v${i}` })
    const key = dynamoose.aws.converter().marshall({ pk: patient.pk, sk: 'PATIENT' })
    try {
      const result = await dynamoose.aws.ddb().updateItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, UpdateExpression: `SET ${sets.join(', ')}`, ConditionExpression: 'attribute_exists(#pk) AND #version = :old', ExpressionAttributeNames: names, ExpressionAttributeValues: dynamoose.aws.converter().marshall(values), ReturnValues: 'ALL_NEW' })
      if (!result.Attributes) throw new Error('Patient update did not return attributes')
      return dynamoose.aws.converter().unmarshall(result.Attributes) as Patient
    } catch (error) {
      if (error instanceof Error && error.name === 'ConditionalCheckFailedException') {
        const current = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: key, ConsistentRead: true })
        if (!current.Item) throw new PatientNotFoundError()
        throw new PatientUpdateConflictError()
      }
      throw error
    }
  }
}
