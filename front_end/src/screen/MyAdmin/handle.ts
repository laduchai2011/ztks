import { My_Admin_Field, My_Admin_Status_Enum, My_Admin_Type_Enum } from '@src/data_struct/account';

export const handle_Status_Text = (my_admin: My_Admin_Field) => {
    switch (my_admin.status) {
        case My_Admin_Status_Enum.INVITATION: {
            return { status_text: 'Gửi lời mời', btn_text: 'Hủy lời mời' };
        }
        case My_Admin_Status_Enum.CANCEL_INVITATION: {
            return { status_text: 'Hủy gửi lời mời', btn_text: 'Gửi lại lời mời' };
        }
        case My_Admin_Status_Enum.JOINED: {
            return { status_text: 'Tham gia', btn_text: 'Yêu cầu rời đi' };
        }
        case My_Admin_Status_Enum.REFUSE: {
            return { status_text: 'Từ trối', btn_text: 'Gửi lại lời mời' };
        }
        case My_Admin_Status_Enum.REQUIRE_LEAVE: {
            return { status_text: 'Yêu cầu rời đi', btn_text: 'Hủy yêu cầu rời đi' };
        }
        case My_Admin_Status_Enum.REQUIRE_RESIGNATION: {
            return { status_text: 'Yêu cầu xin nghỉ', btn_text: 'Đồng ý yêu cầu chấm dứt hợp tác' };
        }
        case My_Admin_Status_Enum.LEAVED: {
            return { status_text: 'Nghỉ', btn_text: 'Gửi lại lời mời' };
        }
        default: {
            return { status_text: 'Không gì cả', btn_text: 'Không gì cả' };
        }
    }
};

export const handle_Type_Text = (my_admin: My_Admin_Field) => {
    switch (my_admin.type) {
        case My_Admin_Type_Enum.WORKER: {
            return 'Nhân viên';
        }
        case My_Admin_Type_Enum.FREELANCE: {
            return 'CTV';
        }
        default: {
            return 'Không gì cả';
        }
    }
};

export const handle_Lock_Text = (my_admin: My_Admin_Field) => {
    switch (my_admin.is_lock) {
        case true: {
            return 'Đã khóa';
        }
        case false: {
            return 'Chưa khóa';
        }
        default: {
            return 'Không gì cả';
        }
    }
};

export const handle_Delete_Text = (my_admin: My_Admin_Field) => {
    switch (my_admin.is_delete) {
        case true: {
            return 'Đã xóa';
        }
        case false: {
            return 'Chưa xóa';
        }
        default: {
            return 'Không gì cả';
        }
    }
};
