export interface Account_Field {
    id: string;
    user_name: string;
    password: string;
    phone: string;
    first_name: string;
    last_name: string;
    avatar: string | null;
    is_delete: boolean;
    update_time: string;
    create_time: string;
}

export interface Account_Information_Field {
    added_by_id: string | null;
    account_type: account_type_enum;
    account_id: string;
}

export enum account_type_enum {
    ADMIN = 'admin',
    MEMBER = 'member',
}

export type account_type_type = account_type_enum.ADMIN | account_type_enum.MEMBER;

export interface Add_Member_Body_Field {
    user_name: string;
    password: string;
    phone: string;
    first_name: string;
    last_name: string;
    added_by_id: string;
}

export interface All_Members_Body_Field {
    added_by_id: string;
}

export interface Paged_Account_Field {
    items: Account_Field[];
    total_count: number;
}

export interface Account_Receive_Message_Field {
    account_id_receive_message: string | null;
    zalo_oa_id: string;
    account_id: string;
}

export interface Recommend_Field {
    my_code: string;
    your_code: string | null;
    account_id: string;
}

export enum My_Admin_Type_Enum {
    WORKER = 'worker',
    FREELANCE = 'freelance',
}

export type My_Admin_Type_Type = My_Admin_Type_Enum.WORKER | My_Admin_Type_Enum.FREELANCE;

export enum My_Admin_Status_Enum {
    INVITATION = 'invitation',
    CANCEL_INVITATION = 'cancel_invitation',
    JOINED = 'joined',
    REFUSE = 'refuse',
    REQUIRE_LEAVE = 'require_leave',
    // CANCEL_REQUIRE_LEAVE = 'cancel_require_leave',
    REQUIRE_RESIGNATION = 'require_resignation',
    // CANCEL_REQUIRE_RESIGNATION = 'cancel_require_resignation',
    LEAVED = 'leaved',
}

export type My_Admin_Status_Type =
    | My_Admin_Status_Enum.INVITATION
    | My_Admin_Status_Enum.CANCEL_INVITATION
    | My_Admin_Status_Enum.JOINED
    | My_Admin_Status_Enum.REFUSE
    | My_Admin_Status_Enum.REQUIRE_LEAVE
    // | My_Admin_Status_Enum.CANCEL_REQUIRE_LEAVE
    | My_Admin_Status_Enum.REQUIRE_RESIGNATION
    // | My_Admin_Status_Enum.CANCEL_REQUIRE_RESIGNATION
    | My_Admin_Status_Enum.LEAVED;

export interface My_Admin_Field {
    id: string;
    title: string;
    content: string;
    is_lock: boolean;
    is_delete: boolean;
    office: string;
    type: My_Admin_Type_Type;
    status: My_Admin_Status_Type;
    admin_account_id: string;
    member_account_id: string;
    update_time: string;
    create_time: string;
}

export interface Cursor_My_Admin_Field {
    items: My_Admin_Field[];
    next_cursor: string | null;
}
