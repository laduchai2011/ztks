import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
// import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
// import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { route_enum } from '@src/router/type';
import { Account_Field } from '@src/data_struct/account';
import { My_Admin_Field, My_Admin_Type_Enum, My_Admin_Status_Enum } from '@src/data_struct/account';
import {
    useLazy_get_Account_With_Id_Query,
    useLazy_get_My_Member_V1_By_Member_Account_Id_Query,
} from '@src/redux/query/account_RTK';
import { avatarnull, handleSrcImage, formatDate } from '@src/utility/string';
import { handle_Status_Text, handle_Type_Text, handle_Lock_Text, handle_Delete_Text } from '../../../../handle';

const OneMemberWithSearch: FC<{ member_account_id: string }> = ({ member_account_id }) => {
    // const navigate = useNavigate();
    // const dispatch = useDispatch<AppDispatch>();

    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);
    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);

    const [my_admin, set__my_admin] = useState<My_Admin_Field | undefined>(undefined);
    const [member_account, set__member_account] = useState<Account_Field | null>(null);
    const [status_text, set__status_text] = useState<string>('Gửi lời mời');
    const [type_text, set__type_text] = useState<string>('Nhân viên');
    const [lock_text, set__lock_text] = useState<string>('Chưa khóa');

    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();
    const [get_My_Member_V1_By_Member_Account_Id] = useLazy_get_My_Member_V1_By_Member_Account_Id_Query();

    useEffect(() => {
        if (!account) return;
        if (!is_admin) return;
        if (member_account_id.length === 0) return;

        const timeout = setTimeout(() => {
            get_My_Member_V1_By_Member_Account_Id({
                admin_account_id: account.id,
                member_account_id: member_account_id.trim(),
            })
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        set__my_admin(res_data.data);
                    }
                })
                .catch((err) => console.error(err));
        }, 1000);

        return () => {
            clearTimeout(timeout);
        };
    }, [get_My_Member_V1_By_Member_Account_Id, account, is_admin, member_account_id]);

    useEffect(() => {
        if (!my_admin) return;
        get_Account_With_Id({ id: my_admin.member_account_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__member_account(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [my_admin, get_Account_With_Id]);

    useEffect(() => {
        if (!my_admin) return;
        set__status_text(handle_Status_Text(my_admin).status_text);
        set__type_text(handle_Type_Text(my_admin));
        set__lock_text(handle_Lock_Text(my_admin));
    }, [my_admin]);

    if (!my_admin) return;

    return (
        <div className={style.parent}>
            {/* <div className={style.empty_img}>Chưa có hình ảnh</div> */}
            <img src={member_account?.avatar ? handleSrcImage(member_account?.avatar) : avatarnull} alt="" />
            <div className={style.name}>
                <span>{member_account?.first_name + ' ' + member_account?.last_name}</span>
            </div>
            <div className={style.description}>{my_admin.title}</div>
            <div className={style.infor}>
                <span>Khóa ({lock_text})</span>
                <span>Loại thành viên ({type_text})</span>
                <span>Trạng thái ({status_text})</span>
            </div>
            <div className={style.time}>
                <span>{formatDate(my_admin.update_time)}</span>
                <span>{formatDate(my_admin.create_time)}</span>
            </div>
        </div>
    );
};

export default memo(OneMemberWithSearch);
