import { FC, memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { Account_Field, My_Admin_Field, My_Admin_Type_Enum } from '@src/data_struct/account';
import { useLazy_get_Account_With_Id_Query } from '@src/redux/query/account_RTK';
import { handleSrcImage } from '@src/utility/string';
import { set__member_account } from '@src/redux/slice/My_Admin_Detail';

const MemberAccountCard: FC<{ title: string; my_admin: My_Admin_Field }> = ({ title, my_admin }) => {
    const dispatch = useDispatch<AppDispatch>();

    const member_account: Account_Field | undefined = useSelector(
        (state: RootState) => state.My_Admin_Detail_Slice.member_account
    );

    const [type_text, set__type_text] = useState<string>('');

    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();

    useEffect(() => {
        if (!my_admin) return;
        get_Account_With_Id({ id: my_admin.member_account_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    dispatch(set__member_account(res_data.data));
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [my_admin, dispatch, get_Account_With_Id]);

    useEffect(() => {
        switch (my_admin.type) {
            case My_Admin_Type_Enum.WORKER:
                set__type_text('Nhân viên');
                break;

            case My_Admin_Type_Enum.FREELANCER:
                set__type_text('CTV');
                break;
            default:
                break;
        }
    }, [my_admin]);

    if (!member_account) return;

    return (
        <div className={style.parent}>
            <div className={style.card_header}>{title}</div>

            <div className={style.profile}>
                <div className={style.avatar}>
                    {member_account.avatar ? (
                        <img
                            src={handleSrcImage(member_account.avatar)}
                            alt={member_account.first_name + ' ' + member_account.last_name}
                        />
                    ) : (
                        (member_account.first_name + ' ' + member_account.last_name).charAt(0)
                    )}
                </div>

                <div className={style.profile_info}>
                    <div className={style.name}>{member_account.first_name + ' ' + member_account.last_name}</div>

                    {/* <div className={style.email}>{data.email}</div> */}
                </div>
            </div>

            <div className={style.field}>
                <span>Chức vụ</span>
                <strong>Thành viên</strong>
            </div>

            <div className={style.field}>
                <span>Loại tài khoản</span>
                <strong>{type_text}</strong>
            </div>

            <div className={style.account_id}>ID: {member_account.id}</div>
        </div>
    );
};

export default memo(MemberAccountCard);
