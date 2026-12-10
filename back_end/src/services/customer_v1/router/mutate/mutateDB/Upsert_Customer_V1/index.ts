import { pool } from '@src/connect/postgresql';
import { Upsert_Customer_V1_Body_Field } from '@src/data_struct/customer_v1/body';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';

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
