import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Admin_Create_Invitation_Body_Field } from '@src/data_struct/account/body';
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

class MutateDB_Admin_Create_Invitation {
    private _admin_create_invitation_body: Admin_Create_Invitation_Body_Field | undefined;

    set_Admin_Create_Invitation_Body(admin_create_invitation_body: Admin_Create_Invitation_Body_Field): void {
        this._admin_create_invitation_body = admin_create_invitation_body;
    }

    async run(): Promise<My_Admin_Field | undefined> {
        if (this._admin_create_invitation_body !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result = await client.query<My_Admin_Field>(
                    'SELECT * FROM admin_create_invitation($1, $2, $3, $4, $5::UUID, $6::UUID)',
                    [
                        this._admin_create_invitation_body.title,
                        this._admin_create_invitation_body.content,
                        this._admin_create_invitation_body.office,
                        this._admin_create_invitation_body.type,
                        this._admin_create_invitation_body.admin_account_id,
                        this._admin_create_invitation_body.member_account_id,
                    ]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('Admin_Create_Invitation_FAILED');
                } else {
                    const my_admin = result.rows[0];

                    const create_kafka_event_body: Create_Kafka_Event_Body_Field<My_Admin_Field> = {
                        aggregate_id: my_admin.id,
                        aggregate_type: Kafka_Event_Aggregate_Type_Enum.MY_ADMIN,
                        event_type: Kafka_Event_Event_Type_Enum.MY_ADMIN_UPSERT,
                        topic: Kafka_Event_Topic_Enum.MY_ADMIN_EVENTS,
                        payload: my_admin,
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
                    return my_admin;
                }
            } catch (error) {
                try {
                    await client.query('ROLLBACK');
                } catch (rollbackError) {
                    console.error('Rollback error:', rollbackError);
                }

                console.error('Admin_Create_Invitation error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Admin_Create_Invitation;
