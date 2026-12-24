import { memo, useState } from 'react';
import style from './style.module.scss';
import { My_Admin_Status_Type, My_Admin_Status_Enum } from '@src/data_struct/account';

interface Props {
    status: My_Admin_Status_Type;
    onChange: (status: My_Admin_Status_Type) => void;
}

const statusOptions: { value: My_Admin_Status_Type; label: string }[] = [
    { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
    { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Hủy lời mời' },
    { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
    { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
    { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Yêu cầu rời đi' },
    { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Yêu cầu nghỉ việc' },
    { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
];

const StatusActions = ({ status, onChange }: Props) => {
    const [selected, set__selected] = useState<My_Admin_Status_Type>(status);
    const [is_open, set__is_open] = useState(false);

    const handle_Submit = () => {
        if (selected === status) return;

        const confirmed = window.confirm('Bạn có chắc chắn muốn thay đổi trạng thái quan hệ?');

        if (confirmed) {
            onChange(selected);
        }
    };

    return (
        <div className={style.parent}>
            <div className={style.title}>Thay đổi trạng thái quan hệ</div>

            <div className={style.actions}>
                <select
                    value={selected}
                    onChange={(e) => set__selected(e.target.value as My_Admin_Status_Type)}
                    onFocus={() => set__is_open(true)}
                    onBlur={() => set__is_open(false)}
                >
                    {statusOptions.map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>

                <button disabled={selected === status} onClick={handle_Submit}>
                    Cập nhật trạng thái
                </button>
            </div>
        </div>
    );
};

export default memo(StatusActions);
