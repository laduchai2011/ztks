import { pool } from '@src/connect/postgresql';
import { Cursor_My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Admin_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Admin {
    private _get_my_admin_body: Get_My_Admin_Body_Field | undefined;

    set_Get_My_Admin_Body(get_my_admin_body: Get_My_Admin_Body_Field): void {
        this._get_my_admin_body = get_my_admin_body;
    }

    async run(): Promise<Cursor_My_Admin_Field | void> {
        if (this._get_my_admin_body !== undefined) {
            try {
                const result = await pool.query<{ get_my_admin: Cursor_My_Admin_Field }>(
                    'SELECT * FROM get_my_members_v1($1::UUID, $2::UUID, $3, $4, $5, $6, $7::UUID)',
                    [
                        this._get_my_admin_body.admin_account_id,
                        this._get_my_admin_body.member_account_id,
                        this._get_my_admin_body.is_lock,
                        this._get_my_admin_body.type,
                        this._get_my_admin_body.status,
                        this._get_my_admin_body.limit,
                        this._get_my_admin_body.cursor,
                    ]
                );

                if (result.rows.length > 0) {
                    return result.rows[0].get_my_admin;
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Admin;
