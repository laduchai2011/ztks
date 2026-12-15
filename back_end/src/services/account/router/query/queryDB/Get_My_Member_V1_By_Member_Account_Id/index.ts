import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Member_V1_By_Member_Account_Id_Body_Field } from '@src/data_struct/account/body';

class QueryDB_Get_My_Member_V1_By_Member_Account_Id {
    private _get_my_member_v1_by_member_account_id_body: Get_My_Member_V1_By_Member_Account_Id_Body_Field | undefined;

    set_Get_My_Member_V1_By_Member_Account_Id_Body(
        get_my_members_v1_Body: Get_My_Member_V1_By_Member_Account_Id_Body_Field
    ): void {
        this._get_my_member_v1_by_member_account_id_body = get_my_members_v1_Body;
    }

    async run(): Promise<My_Admin_Field | void> {
        if (this._get_my_member_v1_by_member_account_id_body !== undefined) {
            try {
                const result = await pool.query<My_Admin_Field>(
                    'SELECT * FROM get_my_member_v1_by_member_account_id($1::UUID, $2::UUID)',
                    [
                        this._get_my_member_v1_by_member_account_id_body.admin_account_id,
                        this._get_my_member_v1_by_member_account_id_body.member_account_id,
                    ]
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

export default QueryDB_Get_My_Member_V1_By_Member_Account_Id;
