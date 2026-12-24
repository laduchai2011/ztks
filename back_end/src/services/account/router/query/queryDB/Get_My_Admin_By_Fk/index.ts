import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Admin_By_Fk_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Admin_By_Fk {
    private _get_my_admin_by_fk_body: Get_My_Admin_By_Fk_Body_Field | undefined;

    set_Get_My_Admin_By_Fk_Body(get_my_admin_by_fk_body: Get_My_Admin_By_Fk_Body_Field): void {
        this._get_my_admin_by_fk_body = get_my_admin_by_fk_body;
    }

    async run(): Promise<My_Admin_Field | void> {
        if (this._get_my_admin_by_fk_body !== undefined) {
            try {
                const result = await pool.query<My_Admin_Field>(
                    'SELECT * FROM get_my_admin_by_fk($1::UUID, $2::UUID)',
                    [this._get_my_admin_by_fk_body.admin_account_id, this._get_my_admin_by_fk_body.member_account_id]
                );

                if (result.rows.length > 0) {
                    return result.rows[0];
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Admin_By_Fk;
