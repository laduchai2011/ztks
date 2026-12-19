import { pool } from '@src/connect/postgresql';
import { My_Admin_Statistics_Admin_Member } from '@src/data_struct/account';
import { Get_My_Admin_Statistics_Admin_Member_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Admin_Statistics_Admin_Member {
    private _get_my_admin_statistics_admin_member_body: Get_My_Admin_Statistics_Admin_Member_Body_Field | undefined;

    set_Get_My_Admin_Statistics_Admin_Member_Body(
        get_my_admin_statistics_admin_member_body: Get_My_Admin_Statistics_Admin_Member_Body_Field
    ): void {
        this._get_my_admin_statistics_admin_member_body = get_my_admin_statistics_admin_member_body;
    }

    async run(): Promise<My_Admin_Statistics_Admin_Member | void> {
        if (this._get_my_admin_statistics_admin_member_body !== undefined) {
            try {
                const result = await pool.query<{
                    get_my_admin_statistics_admin_member: My_Admin_Statistics_Admin_Member;
                }>('SELECT * FROM get_my_admin_statistics_admin_member($1::UUID, $2::UUID)', [
                    this._get_my_admin_statistics_admin_member_body.admin_account_id,
                    this._get_my_admin_statistics_admin_member_body.member_account_id,
                ]);

                if (result.rows.length > 0) {
                    return result.rows[0].get_my_admin_statistics_admin_member;
                }
            } catch (error) {
                console.error(error);
            }
        }
    }
}

export default QueryDB_Get_My_Admin_Statistics_Admin_Member;
