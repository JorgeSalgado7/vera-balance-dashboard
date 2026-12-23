import { Injectable } from '@nestjs/common'
import * as dynamoose from 'dynamoose'
import type { TherapeuticProcessEntity } from '../../../domain/entities/therapeutic-process.entity'
import type { FindTherapeuticProcessesByPatientRepository } from '../../../domain/repositories/find-therapeutic-processes-by-patient.repository'
@Injectable()
export class FindTherapeuticProcessesByPatientDynamooseAdapter implements FindTherapeuticProcessesByPatientRepository {
  async findByPatient(id: string): Promise<TherapeuticProcessEntity[]> {
    const table = process.env.DYNAMO_TABLE_NAME!; const converter = dynamoose.aws.converter(); const ids: string[] = []; let lastKey: any
    do {
      const result = await dynamoose.aws.ddb().query({ TableName: table, KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)', ExpressionAttributeValues: converter.marshall({ ':pk': `PATIENT#${id}`, ':prefix': 'THERAPEUTIC_PROCESS#' }), ExclusiveStartKey: lastKey })
      for (const item of result.Items ?? []) { const relation = converter.unmarshall(item); if (typeof relation.sk === 'string') ids.push(relation.sk.slice('THERAPEUTIC_PROCESS#'.length)) }
      lastKey = result.LastEvaluatedKey
    } while (lastKey)
    const unique = [...new Set(ids)]; const processes: TherapeuticProcessEntity[] = []
    for (let offset = 0; offset < unique.length; offset += 100) {
      let keys = unique.slice(offset, offset + 100).map(pk => converter.marshall({ pk, sk: 'THERAPEUTIC_PROCESS' })); let attempts = 0
      while (keys.length) {
        if (++attempts > 6) throw new Error('Unable to retrieve all processes')
        const result = await dynamoose.aws.ddb().batchGetItem({ RequestItems: { [table]: { Keys: keys } } })
        processes.push(...(result.Responses?.[table] ?? []).map(item => converter.unmarshall(item) as TherapeuticProcessEntity))
        keys = result.UnprocessedKeys?.[table]?.Keys ?? []
      }
    }
    return processes
  }
}
