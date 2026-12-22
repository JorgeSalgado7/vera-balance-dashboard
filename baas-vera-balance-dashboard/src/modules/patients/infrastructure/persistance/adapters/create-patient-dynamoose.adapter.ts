import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { Patient } from '../../../domain/entities/patient.entity'
@Injectable()
export class CreatePatientDynamooseAdapter {
  async create(patient: Patient): Promise<Patient> {
    await dynamoose.aws.ddb().putItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Item: dynamoose.aws.converter().marshall(patient), ConditionExpression: 'attribute_not_exists(pk)' })
    return patient
  }
}
