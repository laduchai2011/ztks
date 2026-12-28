import { account_type_type, My_Admin_Status_Type, My_Admin_Type_Type } from '.';

export interface Get_Reply_Account_Body_Field {
    page: number;
    size: number;
    chat_room_id: string;
}

export interface Get_Not_Reply_Account_Body_Field {
    page: number;
    size: number;
    chat_room_id: string;
    account_id: string;
}

export interface Create_Reply_Account_Body_Field {
    authorized_account_id: string;
    chat_room_id: string;
    account_id: string;
}

export interface Get_Account_Receive_Message_Body_Field {
    zalo_oa_id: string;
    account_id: string;
}

export interface Create_Account_Receive_Message_Body_Field {
    account_id_receive_message?: string;
    zalo_oa_id: string;
    account_id: string;
}

export interface Update_Account_Receive_Message_Body_Field {
    account_id_receive_message?: string;
    zalo_oa_id: string;
    account_id: string;
}

export interface Get_Members_Body_Field {
    page: number;
    size: number;
    searched_account_id?: string;
    account_id: string;
}

export interface Add_Member_V1_Body_Field {
    added_by_id: string;
    account_id: string;
}

export interface Create_Account_Information_Body_Field {
    account_type: account_type_type;
    account_id: string;
}

export interface Edit_Infor_Account_Body_Field {
    id: string;
    first_name: string;
    last_name: string;
    avatar: string;
}

export interface Check_Forget_Password_Body_Field {
    user_name: string;
    phone: string;
}

export interface Forget_Password_Body_Field {
    user_name: string;
    password: string;
    phone: string;
}

export interface Get_My_Recommend_Body_Field {
    account_id: string;
}

export interface Add_Your_Recommend_Body_Field {
    your_code: string;
    account_id: string;
}

export interface Get_My_Account_Information_Body_Field {
    account_id: string;
}

export interface Leave_All_Account_Receive_Message_Body_Field {
    account_id: string;
}

export interface Leave_Admin_Body_Field {
    account_id: string;
}

export interface Admin_Create_Invitation_Body_Field {
    title: string;
    content: string;
    office: string;
    type: My_Admin_Type_Type;
    admin_account_id: string;
    member_account_id: string;
}

export interface Admin_Cancel_Invitation_Body_Field {
    my_admin_id: string;
    admin_account_id: string;
    title: string;
    content: string;
}

export interface Member_Join_Body_Field {
    my_admin_id: string;
    member_account_id: string;
    title: string;
    content: string;
}

export interface Member_Refuse_Body_Field {
    my_admin_id: string;
    member_account_id: string;
    title: string;
    content: string;
}

export interface Admin_Require_Leave_Body_Field {
    my_admin_id: string;
    admin_account_id: string;
    title: string;
    content: string;
}

export interface Admin_Cancel_Require_Leave_Body_Field {
    my_admin_id: string;
    admin_account_id: string;
    title: string;
    content: string;
}

export interface Member_Require_Resignation_Body_Field {
    my_admin_id: string;
    member_account_id: string;
    title: string;
    content: string;
}

export interface Member_Cancel_Require_Resignation_Body_Field {
    my_admin_id: string;
    member_account_id: string;
    title: string;
    content: string;
}

export interface Member_Agree_Require_Leave_Body_Field {
    my_admin_id: string;
    member_account_id: string;
    title: string;
    content: string;
}

export interface Admin_Agree_Require_Resignation_Body_Field {
    my_admin_id: string;
    admin_account_id: string;
    title: string;
    content: string;
}

export interface Get_My_Members_V1_Body_Field {
    admin_account_id: string;
    is_lock: boolean | null;
    type: My_Admin_Type_Type | null;
    status: My_Admin_Status_Type | null;
    limit: number;
    cursor: string | null;
}

export interface Get_My_Admin_Body_Field {
    admin_account_id: string | null;
    member_account_id: string | null;
    is_lock: boolean | null;
    type: My_Admin_Type_Type | null;
    status: My_Admin_Status_Type | null;
    limit: number;
    cursor: string | null;
}

export interface Get_My_Admin_By_Id_Body_Field {
    id: string;
}

export interface Get_My_Member_V1_By_Member_Account_Id_Body_Field {
    admin_account_id: string;
    member_account_id: string;
}

export interface Get_My_Admin_By_Fk_Body_Field {
    admin_account_id: string;
    member_account_id: string;
}

export interface Get_My_Admin_Statistics_Admin_Body_Field {
    admin_account_id: string;
}

export interface Get_My_Admin_Statistics_Member_Body_Field {
    member_account_id: string;
}

export interface Get_My_Admin_Statistics_Admin_Member_Body_Field {
    admin_account_id: string;
    member_account_id: string;
}

export interface My_Admin_Search_Body_Field {
    from: number;
    size: number;
    admin_account_id?: string;
    member_account_id?: string;
    search_content?: string;
    is_delete: boolean;
    is_lock_enabled?: boolean;
    is_lock?: boolean;
    type?: My_Admin_Type_Type | null;
    office?: string | null;
    status?: My_Admin_Status_Type | null;
}

export interface Get_My_Admin_Changes_By_Fk_Body_Field {
    my_admin_id: string;
    limit: number;
    cursor: string | null;
}
