import { Get_My_Members_V1_Body_Field, My_Admin_Search_Body_Field } from '@src/data_struct/account/body';

export interface state_props {
    searched_member_v1_ids: string[];
    filter: {
        is_delete: boolean;
    };

    is_show_add_member_v1: boolean;

    is_statistics_admin_member: boolean;

    get_my_member_v1_body: Get_My_Members_V1_Body_Field;

    my_admin_search_body: My_Admin_Search_Body_Field;
}
