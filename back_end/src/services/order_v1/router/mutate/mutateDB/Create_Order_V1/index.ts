import { pool } from '@src/connect/postgresql';
import { Order_V1_Field, Order_V1_Type_Enum } from '@src/data_struct/order_v1';
import {
    Create_Order_V1_Body_Field,
    Create_Order_V1_Inventory_Reservation_Body_Field,
    Create_Order_V1_Service_Body_Field,
} from '@src/data_struct/order_v1/body';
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

class MutateDB_Create_Order_V1 {
    private _create_order_v1_body: Create_Order_V1_Body_Field | undefined;
    private _payload:
        | {
              order: Create_Order_V1_Service_Body_Field;
              inventory_reservation: Create_Order_V1_Inventory_Reservation_Body_Field[];
          }
        | undefined;

    set_Create_Order_V1_Body(create_order_v1_body: Create_Order_V1_Body_Field): void {
        this._create_order_v1_body = create_order_v1_body;
    }

    set_Payload(payload: {
        order: Create_Order_V1_Service_Body_Field;
        inventory_reservation: Create_Order_V1_Inventory_Reservation_Body_Field[];
    }): void {
        this._payload = payload;
    }

    async run(): Promise<Order_V1_Field | undefined> {
        if (this._create_order_v1_body !== undefined && this._payload !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result_order_v1 = await client.query<Order_V1_Field>(
                    'SELECT * FROM create_order_v1($1::VARCHAR(255), $2::TEXT, $3::VARCHAR(255), $4::VARCHAR(255), $5::UUID, $6::UUID, $7::UUID, $8::BOOLEAN, $9::DECIMAL(20,2), $10::JSONB, $11::JSONB, $12::UUID, $13::UUID)',
                    [
                        this._create_order_v1_body.title,
                        this._create_order_v1_body.content,
                        this._create_order_v1_body.idempotency_key,
                        this._create_order_v1_body.type,
                        this._create_order_v1_body.sales_team_id,
                        this._create_order_v1_body.created_account_id,
                        this._create_order_v1_body.admin_account_id,
                        this._create_order_v1_body.is_pay ?? false,
                        this._create_order_v1_body.money ?? 0,
                        JSON.stringify(this._create_order_v1_body.images),
                        JSON.stringify(this._create_order_v1_body.videos),
                        this._create_order_v1_body.customer_v1_id ?? null,
                        this._create_order_v1_body.received_account_id ?? null,
                    ]
                );

                if (result_order_v1.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('CREATE_ORDER_FAILED');
                }

                const new_order_v1 = result_order_v1.rows[0];

                switch (new_order_v1.type) {
                    case Order_V1_Type_Enum.PRODUCT: {
                        const create_kafka_event_body: Create_Kafka_Event_Body_Field<{
                            order: Create_Order_V1_Service_Body_Field;
                            inventory_reservation: Create_Order_V1_Inventory_Reservation_Body_Field[];
                        }> = {
                            aggregate_id: new_order_v1.id,
                            aggregate_type: Kafka_Event_Aggregate_Type_Enum.ORDER_V1,
                            event_type: Kafka_Event_Event_Type_Enum.ORDER_V1_CREATED,
                            topic: Kafka_Event_Topic_Enum.ORDER_EVENTS,
                            payload: this._payload,
                        };

                        // for (let i: number = 0; i < create_kafka_event_body.payload.inventory_reservation.length; i++) {
                        //     create_kafka_event_body.payload.inventory_reservation[i].order_v1_id =
                        //         result_order_v1.rows[0].id;
                        // }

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

                        return new_order_v1;

                        // if (result_order_v1.rows.length > 0) {
                        //     return result_order_v1.rows[0];
                        // }
                        // break;
                    }
                    case Order_V1_Type_Enum.SERVICE: {
                        await client.query('ROLLBACK');
                        break;
                    }
                    default: {
                        await client.query('ROLLBACK');
                        break;
                    }
                }
            } catch (error) {
                try {
                    await client.query('ROLLBACK');
                } catch (rollbackError) {
                    console.error('Rollback error:', rollbackError);
                }

                console.error('Create order error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Create_Order_V1;
