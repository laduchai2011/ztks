import { pool } from '@src/connect/postgresql';
import { Cursor_My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Members_V1_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Members_V1 {
    private _get_my_members_v1_Body: Get_My_Members_V1_Body_Field | undefined;

    set_Get_My_Members_V1_Body(get_my_members_v1_Body: Get_My_Members_V1_Body_Field): void {
        this._get_my_members_v1_Body = get_my_members_v1_Body;
    }

    async run(): Promise<Cursor_My_Admin_Field | void> {
        if (this._get_my_members_v1_Body !== undefined) {
            try {
                const result = await pool.query<{ get_my_members_v1: Cursor_My_Admin_Field }>(
                    'SELECT * FROM get_my_members_v1($1::UUID, $2, $3, $4, $5, $6::UUID)',
                    [
                        this._get_my_members_v1_Body.admin_account_id,
                        this._get_my_members_v1_Body.is_lock,
                        this._get_my_members_v1_Body.type,
                        this._get_my_members_v1_Body.status,
                        this._get_my_members_v1_Body.limit,
                        this._get_my_members_v1_Body.cursor,
                    ]
                );

                if (result.rows.length > 0) {
                    return result.rows[0].get_my_members_v1;
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Members_V1;
