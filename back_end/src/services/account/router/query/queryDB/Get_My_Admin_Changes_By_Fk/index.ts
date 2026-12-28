import { pool } from '@src/connect/postgresql';
import { Cursor_My_Admin_Change_Field } from '@src/data_struct/account';
import { Get_My_Admin_Changes_By_Fk_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Admin_Changes_By_Fk {
    private _get_my_admin_changes_by_fk_body: Get_My_Admin_Changes_By_Fk_Body_Field | undefined;

    set_Get_My_Admin_Changes_By_Fk_Body(get_my_admin_changes_by_fk_body: Get_My_Admin_Changes_By_Fk_Body_Field): void {
        this._get_my_admin_changes_by_fk_body = get_my_admin_changes_by_fk_body;
    }

    async run(): Promise<Cursor_My_Admin_Change_Field | void> {
        if (this._get_my_admin_changes_by_fk_body !== undefined) {
            try {
                const result = await pool.query<{ get_my_admin_changes_by_fk: Cursor_My_Admin_Change_Field }>(
                    'SELECT * FROM get_my_admin_changes_by_fk($1::UUID, $2, $3::UUID)',
                    [
                        this._get_my_admin_changes_by_fk_body.my_admin_id,
                        this._get_my_admin_changes_by_fk_body.limit,
                        this._get_my_admin_changes_by_fk_body.cursor,
                    ]
                );

                if (result.rows.length > 0) {
                    return result.rows[0].get_my_admin_changes_by_fk;
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Admin_Changes_By_Fk;
