import { pool } from '@src/connect/postgresql';
import { My_Admin_Field } from '@src/data_struct/account';
import { Admin_Create_Invitation_Body_Field } from '@src/data_struct/account/body';

class MutateDB_Admin_Create_Invitation {
    private _admin_create_invitation_body: Admin_Create_Invitation_Body_Field | undefined;

    set_Admin_Create_Invitation_Body(admin_create_invitation_body: Admin_Create_Invitation_Body_Field): void {
        this._admin_create_invitation_body = admin_create_invitation_body;
    }

    async run(): Promise<My_Admin_Field | undefined> {
        if (this._admin_create_invitation_body !== undefined) {
            const client = await pool.connect();

            try {
                await client.query('BEGIN');

                const result = await client.query<My_Admin_Field>(
                    'SELECT * FROM admin_create_invitation($1, $2, $3, $4, $5::UUID, $6::UUID)',
                    [
                        this._admin_create_invitation_body.title,
                        this._admin_create_invitation_body.content,
                        this._admin_create_invitation_body.office,
                        this._admin_create_invitation_body.type,
                        this._admin_create_invitation_body.admin_account_id,
                        this._admin_create_invitation_body.member_account_id,
                    ]
                );

                if (result.rows.length === 0) {
                    await client.query('ROLLBACK');
                    throw new Error('Admin_Create_Invitation_FAILED');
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

                console.error('Admin_Create_Invitation error:', error);
                throw error;
            } finally {
                client.release();
            }
        }
    }
}

export default MutateDB_Admin_Create_Invitation;
