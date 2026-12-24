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
    FREELANCER = 'freelancer',
}

export type My_Admin_Type_Type = My_Admin_Type_Enum.WORKER | My_Admin_Type_Enum.FREELANCER;

export enum My_Admin_Status_Enum {
    INVITED = 'invited',
    CANCEL_INVITED = 'cancel_invited',
    JOINED = 'joined',
    REFUSED = 'refused',
    REQUIRED_LEAVE = 'required_leave',
    REQUIRED_RESIGNATION = 'required_resignation',
    LEAVED = 'leaved',
}

export type My_Admin_Status_Type =
    | My_Admin_Status_Enum.INVITED
    | My_Admin_Status_Enum.CANCEL_INVITED
    | My_Admin_Status_Enum.JOINED
    | My_Admin_Status_Enum.REFUSED
    | My_Admin_Status_Enum.REQUIRED_LEAVE
    | My_Admin_Status_Enum.REQUIRED_RESIGNATION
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

export interface My_Admin_Change_Field {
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
    my_admin_id: string;
    create_time: string;
}

export interface Cursor_My_Admin_Field {
    items: My_Admin_Field[];
    next_cursor: string | null;
}

export interface Cursor_My_Admin_Change_Field {
    items: My_Admin_Change_Field[];
    next_cursor: string | null;
}

export interface My_Admin_Statistics_Admin {
    id: string;

    all_members: number;
    all_members_this_week: number;
    all_members_this_month: number;
    all_members_last_week: number;
    all_members_last_month: number;

    joined_members: number;
    joined_members_this_week: number;
    joined_members_this_month: number;
    joined_members_last_week: number;
    joined_members_last_month: number;

    refused_members: number;
    refused_members_this_week: number;
    refused_members_this_month: number;
    refused_members_last_week: number;
    refused_members_last_month: number;

    invited_members: number;
    invited_members_this_week: number;
    invited_members_this_month: number;
    invited_members_last_week: number;
    invited_members_last_month: number;

    required_leave_members: number;
    required_leave_members_this_week: number;
    required_leave_members_this_month: number;
    required_leave_members_last_week: number;
    required_leave_members_last_month: number;

    required_resignation_members: number;
    required_resignation_members_this_week: number;
    required_resignation_members_this_month: number;
    required_resignation_members_last_week: number;
    required_resignation_members_last_month: number;

    leaved_members: number;
    leaved_members_this_week: number;
    leaved_members_this_month: number;
    leaved_members_last_week: number;
    leaved_members_last_month: number;

    admin_account_id: string;
    update_time: Date;
    create_time: Date;
}

export interface My_Admin_Statistics_Member {
    id: string;

    all_admins: number;
    all_admins_this_week: number;
    all_admins_this_month: number;
    all_admins_last_week: number;
    all_admins_last_month: number;

    joined_admins: number;
    joined_admins_this_week: number;
    joined_admins_this_month: number;
    joined_admins_last_week: number;
    joined_admins_last_month: number;

    refused_admins: number;
    refused_admins_this_week: number;
    refused_admins_this_month: number;
    refused_admins_last_week: number;
    refused_admins_last_month: number;

    invited_admins: number;
    invited_admins_this_week: number;
    invited_admins_this_month: number;
    invited_admins_last_week: number;
    invited_admins_last_month: number;

    required_leave_admins: number;
    required_leave_admins_this_week: number;
    required_leave_admins_this_month: number;
    required_leave_admins_last_week: number;
    required_leave_admins_last_month: number;

    required_resignation_admins: number;
    required_resignation_admins_this_week: number;
    required_resignation_admins_this_month: number;
    required_resignation_admins_last_week: number;
    required_resignation_admins_last_month: number;

    leaved_admins: number;
    leaved_admins_this_week: number;
    leaved_admins_this_month: number;
    leaved_admins_last_week: number;
    leaved_admins_last_month: number;

    member_account_id: string;
    update_time: Date;
    create_time: Date;
}

export interface My_Admin_Statistics_Admin_Member {
    id: string;

    all: number;
    all_this_week: number;
    all_this_month: number;
    all_last_week: number;
    all_last_month: number;

    joined: number;
    joined_this_week: number;
    joined_this_month: number;
    joined_last_week: number;
    joined_last_month: number;

    refused: number;
    refused_this_week: number;
    refused_this_month: number;
    refused_last_week: number;
    refused_last_month: number;

    invited: number;
    invited_this_week: number;
    invited_this_month: number;
    invited_last_week: number;
    invited_last_month: number;

    required_leave: number;
    required_leave_this_week: number;
    required_leave_this_month: number;
    required_leave_last_week: number;
    required_leave_last_month: number;

    required_resignation: number;
    required_resignation_this_week: number;
    required_resignation_this_month: number;
    required_resignation_last_week: number;
    required_resignation_last_month: number;

    leaved: number;
    leaved_this_week: number;
    leaved_this_month: number;
    leaved_last_week: number;
    leaved_last_month: number;

    admin_account_id: string;
    member_account_id: string;
    update_time: Date;
    create_time: Date;
}

export interface My_Admin_Hit_Field {
    total: {
        value: number;
        relation: string;
    };
    max_score: number;
    hits: {
        _index: string;
        _id: string;
        _score: number;
        _source: {
            admin_account_id: string;
            member_account_id: string;
            search_content: string;
            is_lock: boolean;
            office: string;
            type: My_Admin_Type_Type;
            status: My_Admin_Status_Type;
            is_delete: false;
            update_time: string;
            create_time: string;
        };
    }[];
}
