import { memo } from 'react';
import style from './style.module.scss';
import { My_Admin_Field, My_Admin_Status_Type, My_Admin_Status_Enum } from '@src/data_struct/account';

interface Props {
    data: My_Admin_Field;
}

const statusLabel: Record<My_Admin_Status_Type, string> = {
    invited: My_Admin_Status_Enum.INVITED,
    cancel_invited: My_Admin_Status_Enum.CANCEL_INVITED,
    joined: My_Admin_Status_Enum.JOINED,
    refused: My_Admin_Status_Enum.REFUSED,
    required_leave: My_Admin_Status_Enum.REQUIRED_LEAVE,
    required_resignation: My_Admin_Status_Enum.REQUIRED_RESIGNATION,
    leaved: My_Admin_Status_Enum.LEAVED,
};

const StatusOverview = ({ data }: Props) => {
    return (
        <div className={style.parent}>
            <div className={`${style.status} ${style[data.status]}`}>{statusLabel[data.status]}</div>

            <div className={style.info}>
                <span>Cập nhật lần cuối</span>
                <strong>{new Date(data.update_time).toLocaleString('vi-VN')}</strong>
            </div>

            <div className={style.info}>
                <span>Ngày tạo</span>
                <strong>{new Date(data.create_time).toLocaleString('vi-VN')}</strong>
            </div>
        </div>
    );
};

export default memo(StatusOverview);
