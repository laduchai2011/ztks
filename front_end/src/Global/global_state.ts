import { ToastMessage_Data_Props } from '@src/component/ToastMessage/type';
import { My_Admin_Field } from '@src/data_struct/account';

export interface global_state_props {
    is_loading: boolean;
    toast_message: {
        data: ToastMessage_Data_Props;
    };
    is_admin: boolean;
    selected_my_admin?: My_Admin_Field;
}
