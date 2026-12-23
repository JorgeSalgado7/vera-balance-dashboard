import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { TherapeuticProcessEntity } from '../../../domain/entities/therapeutic-process.entity'
import type { FindAllTherapeuticProcessesRepository } from '../../../domain/repositories/find-all-therapeutic-processes.repository'
@Injectable()
export class FindAllTherapeuticProcessesDynamooseAdapter implements FindAllTherapeuticProcessesRepository {
  async findAll(): Promise<TherapeuticProcessEntity[]> {
    const processes: TherapeuticProcessEntity[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: process.env.DYNAMO_TABLE_NAME!, IndexName: 'GSI1', KeyConditionExpression: 'gsi1pk = :pk', ExpressionAttributeValues: dynamoose.aws.converter().marshall({ ':pk': 'THERAPEUTIC_PROCESS' }), ExclusiveStartKey: lastKey })
      processes.push(...(result.Items ?? []).map(item => dynamoose.aws.converter().unmarshall(item) as TherapeuticProcessEntity)); lastKey = result.LastEvaluatedKey
    } while (lastKey)
    return processes
  }
}
