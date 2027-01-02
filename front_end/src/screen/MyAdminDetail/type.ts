import { Account_Field, My_Admin_Status_Type } from '@src/data_struct/account';

export interface state_props {
    admin_account?: Account_Field;
    member_account?: Account_Field;

    next_status: My_Admin_Status_Type | null;
    new_content: string;
}
