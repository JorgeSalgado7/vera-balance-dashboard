import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { Patient } from '../../../domain/entities/patient.entity'
@Injectable()
export class FindPatientByIdDynamooseAdapter {
  async findById(id: string): Promise<Patient | null> {
    const result = await dynamoose.aws.ddb().getItem({ TableName: process.env.DYNAMO_TABLE_NAME!, Key: dynamoose.aws.converter().marshall({ pk: id, sk: 'PATIENT' }) })
    return result.Item ? dynamoose.aws.converter().unmarshall(result.Item) as Patient : null
  }
}
