import { pool } from '@src/connect/postgresql';
import { My_Admin_Statistics_Admin } from '@src/data_struct/account';
import { Get_My_Admin_Statistics_Admin_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Admin_Statistics_Admin {
    private _get_my_admin_statistics_admin_body: Get_My_Admin_Statistics_Admin_Body_Field | undefined;

    set_Get_My_Admin_Statistics_Admin_Body(
        get_my_admin_statistics_admin_body: Get_My_Admin_Statistics_Admin_Body_Field
    ): void {
        this._get_my_admin_statistics_admin_body = get_my_admin_statistics_admin_body;
    }

    async run(): Promise<My_Admin_Statistics_Admin | void> {
        if (this._get_my_admin_statistics_admin_body !== undefined) {
            try {
                const result = await pool.query<{
                    get_my_admin_statistics_admin: My_Admin_Statistics_Admin;
                }>('SELECT * FROM get_my_admin_statistics_admin($1::UUID)', [
                    this._get_my_admin_statistics_admin_body.admin_account_id,
                ]);

                if (result.rows.length > 0) {
                    return result.rows[0].get_my_admin_statistics_admin;
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Admin_Statistics_Admin;
