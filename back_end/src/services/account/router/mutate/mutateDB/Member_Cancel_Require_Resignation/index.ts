import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Member_Cancel_Require_Resignation_Body_Field } from '@src/data_struct/account/body';

class MutateDB_Member_Cancel_Require_Resignation {
    private _member_cancel_require_resignation_body: Member_Cancel_Require_Resignation_Body_Field | undefined;

    set_Member_Cancel_Require_Resignation_Body(
        member_cancel_require_resignation_body: Member_Cancel_Require_Resignation_Body_Field
    ): void {
        this._member_cancel_require_resignation_body = member_cancel_require_resignation_body;
    }

    async run(): Promise<My_Admin_Field | undefined> {
        if (this._member_cancel_require_resignation_body !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result = await client.query<My_Admin_Field>(
                    'SELECT * FROM member_cancel_require_resignation($1::UUID, $2::UUID, $3, $4)',
                    [
                        this._member_cancel_require_resignation_body.my_admin_id,
                        this._member_cancel_require_resignation_body.member_account_id,
                        this._member_cancel_require_resignation_body.title,
                        this._member_cancel_require_resignation_body.content,
                    ]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('Member_Cancel_Require_Resignation_FAILED');
                } else {
                    await client.query('COMMIT');
                    return result.rows[0];
                }
            } catch (error) {
                try {
                    await client.query('ROLLBACK');
                } catch (rollbackError) {
                    console.error('Rollback error:', rollbackError);
                }

                console.error('Member_Cancel_Require_Resignation error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Member_Cancel_Require_Resignation;
