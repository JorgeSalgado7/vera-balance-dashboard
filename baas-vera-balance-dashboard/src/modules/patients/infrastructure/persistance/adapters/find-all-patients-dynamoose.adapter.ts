import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { Patient } from '../../../domain/entities/patient.entity'
@Injectable()
export class FindAllPatientsDynamooseAdapter {
  async findAll(): Promise<Patient[]> {
    const patients: Patient[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: process.env.DYNAMO_TABLE_NAME!, IndexName: 'GSI1', KeyConditionExpression: 'gsi1pk = :pk', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': 'PATIENT' }), ExclusiveStartKey: lastKey })
      patients.push(...(result.Items ?? []).map(item => dynamoose.aws.converter().unmarshall(item) as Patient))
      lastKey = result.LastEvaluatedKey
    } while (lastKey)
    return patients
  }
}
