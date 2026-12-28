import { Account_Field } from '@src/data_struct/account';

export interface state_props {
    admin_account?: Account_Field;
    member_account?: Account_Field;

    new_content: string;
}
