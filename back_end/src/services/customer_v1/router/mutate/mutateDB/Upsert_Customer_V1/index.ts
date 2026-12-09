import { pool } from '@src/connect/postgresql';
import { Upsert_Customer_V1_Body_Field } from '@src/data_struct/customer_v1/body';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';
import {
    Kafka_Event_Field,
    Kafka_Event_Topic_Enum,
    Kafka_Event_Event_Type_Enum,
    Kafka_Event_Aggregate_Type_Enum,
} from '@src/data_struct/kafka';
import { Create_Kafka_Event_Body_Field } from '@src/data_struct/kafka/body';
import { getEnv } from '@src/mode';
import { myEnv } from '@src/mode/type';

const prefix = getEnv() === myEnv.Dev ? '_dev' : '';

class MutateDB_Upsert_Customer_V1 {
    private _create_customer_v1_body: Upsert_Customer_V1_Body_Field | undefined;

    set_Upsert_Customer_V1_Body = (create_customer_v1_body: Upsert_Customer_V1_Body_Field) => {
        this._create_customer_v1_body = create_customer_v1_body;
    };

    async run(): Promise<Customer_V1_Field | void> {
        if (this._create_customer_v1_body !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result = await client.query<Customer_V1_Field>(
                    'SELECT * FROM create_customer_v1($1, $2, $3, $4::UUID, $5::UUID)',
                    [
                        this._create_customer_v1_body.name,
                        this._create_customer_v1_body.phone,
                        this._create_customer_v1_body.address,
                        this._create_customer_v1_body.member_account_id,
                        this._create_customer_v1_body.admin_account_id,
                    ]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('CREATE_CUSTOMER_V1_FAILED');
                } else {
                    const customer_v1 = result.rows[0];

                    const create_kafka_event_body: Create_Kafka_Event_Body_Field<Customer_V1_Field> = {
                        aggregate_id: customer_v1.id,
                        aggregate_type: Kafka_Event_Aggregate_Type_Enum.CUSTOMER_V1,
                        event_type: Kafka_Event_Event_Type_Enum.CUSTOMER_V1_UPSERTED,
                        topic: Kafka_Event_Topic_Enum.SHOP_EVENTS,
                        payload: customer_v1,
                    };

                    const result_kafka_event = await client.query<Kafka_Event_Field>(
                        'SELECT * FROM create_kafka_event($1::UUID, $2, $3, $4, $5::JSONB)',
                        [
                            create_kafka_event_body.aggregate_id,
                            create_kafka_event_body.aggregate_type,
                            create_kafka_event_body.event_type,
                            create_kafka_event_body.topic + prefix,
                            create_kafka_event_body.payload,
                        ]
                    );

                    if (result_kafka_event.rows.length === 0) {
                        await client.query('ROLLBACK');
                        throw new Error('CREATE_KAFKA_EVENT_FAILED');
                    }

                    await client.query('COMMIT');
                    return customer_v1;
                }
            } catch (error) {
                try {
                    await client.query('ROLLBACK');
                } catch (rollbackError) {
                    console.error('Rollback error:', rollbackError);
                }

                console.error('Create_Customer_V1 error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Upsert_Customer_V1;
