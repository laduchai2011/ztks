import { pool } from '@src/connect/postgresql';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';
import { Get_Customer_V1_By_Phone_Body_Field } from '@src/data_struct/customer_v1/body';

class QueryDB_Get_Customer_V1_By_Phone {
    private _get_customer_v1_by_phone_body: Get_Customer_V1_By_Phone_Body_Field | undefined;

    set_Get_Customer_V1_By_Phone_Body(get_customer_v1_by_phone_body: Get_Customer_V1_By_Phone_Body_Field): void {
        this._get_customer_v1_by_phone_body = get_customer_v1_by_phone_body;
    }

    async run(): Promise<Customer_V1_Field | void> {
        if (this._get_customer_v1_by_phone_body !== undefined) {
            try {
                const result = await pool.query<Customer_V1_Field>(
                    `SELECT * FROM get_customer_v1_by_phone($1, $2::UUID);`,
                    [this._get_customer_v1_by_phone_body.phone, this._get_customer_v1_by_phone_body.account_id]
                );

                if (result.rows.length > 0) {
                    return result.rows[0];
                }
            } catch (error) {
                console.error(error);
                throw error;
            }
        }
    }
}

export default QueryDB_Get_Customer_V1_By_Phone;
