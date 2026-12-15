import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Member_Refuse_Body_Field } from '@src/data_struct/account/body';

class MutateDB_Member_Refuse {
    private _member_refuse_body: Member_Refuse_Body_Field | undefined;

    set_Member_Refuse_Body(member_refuse_body: Member_Refuse_Body_Field): void {
        this._member_refuse_body = member_refuse_body;
    }

    async run(): Promise<My_Admin_Field | undefined> {
        if (this._member_refuse_body !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result = await client.query<My_Admin_Field>(
                    'SELECT * FROM member_refuse($1::UUID, $2::UUID, $3, $4)',
                    [
                        this._member_refuse_body.my_admin_id,
                        this._member_refuse_body.member_account_id,
                        this._member_refuse_body.title,
                        this._member_refuse_body.content,
                    ]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('Member_Refuse_FAILED');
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

                console.error('Member_Refuse error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Member_Refuse;
