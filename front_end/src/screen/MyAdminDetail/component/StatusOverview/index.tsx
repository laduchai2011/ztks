import { FC, memo } from 'react';
import style from './style.module.scss';
import { My_Admin_Field, My_Admin_Status_Type } from '@src/data_struct/account';

const status_label: Record<My_Admin_Status_Type, string> = {
    invited: 'Đã mời',
    cancel_invited: 'Hủy lời mời',
    joined: 'Đã tham gia',
    refused: 'Đã từ chối',
    required_leave: 'Yêu cầu rời đi',
    required_resignation: 'Xin nghỉ việc',
    leaved: 'Đã rời đi',
};

// const status_options: { value: My_Admin_Status_Type; label: string }[] = [
//     { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
//     { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Hủy lời mời' },
//     { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
//     { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
//     { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Yêu cầu rời đi' },
//     { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Xin nghỉ việc' },
//     { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
// ];

const StatusOverview: FC<{
    my_admin: My_Admin_Field;
}> = ({ my_admin }) => {
    return (
        <div className={style.parent}>
            <div className={`${style.status} ${style[my_admin.status]}`}>{status_label[my_admin.status]}</div>

            <div className={style.info}>
                <span>Cập nhật lần cuối</span>
                <strong>{new Date(my_admin.update_time).toLocaleString('vi-VN')}</strong>
            </div>

            <div className={style.info}>
                <span>Ngày tạo</span>
                <strong>{new Date(my_admin.create_time).toLocaleString('vi-VN')}</strong>
            </div>
        </div>
    );
};

export default memo(StatusOverview);
