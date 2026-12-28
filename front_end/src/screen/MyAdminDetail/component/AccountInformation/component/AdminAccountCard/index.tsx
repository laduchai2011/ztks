import { FC, memo, useEffect } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { Account_Field, My_Admin_Field } from '@src/data_struct/account';
import { useLazy_get_Account_With_Id_Query } from '@src/redux/query/account_RTK';
import { handleSrcImage } from '@src/utility/string';
import { set__admin_account } from '@src/redux/slice/My_Admin_Detail';

const AdminAccountCard: FC<{ title: string; my_admin: My_Admin_Field }> = ({ title, my_admin }) => {
    const dispatch = useDispatch<AppDispatch>();

    const admin_account: Account_Field | undefined = useSelector(
        (state: RootState) => state.My_Admin_Detail_Slice.admin_account
    );

    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();

    useEffect(() => {
        if (!my_admin) return;
        get_Account_With_Id({ id: my_admin.admin_account_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    dispatch(set__admin_account(res_data.data));
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, my_admin, get_Account_With_Id]);

    if (!admin_account) return;

    return (
        <div className={style.parent}>
            <div className={style.card_header}>{title}</div>

            <div className={style.profile}>
                <div className={style.avatar}>
                    {admin_account.avatar ? (
                        <img
                            src={handleSrcImage(admin_account.avatar)}
                            alt={admin_account.first_name + ' ' + admin_account.last_name}
                        />
                    ) : (
                        (admin_account.first_name + ' ' + admin_account.last_name).charAt(0)
                    )}
                </div>

                <div className={style.profile_info}>
                    <div className={style.name}>{admin_account.first_name + ' ' + admin_account.last_name}</div>

                    {/* <div className={style.email}>{data.email}</div> */}
                </div>
            </div>

            <div className={style.field}>
                <span>Chức vụ</span>
                <strong>Admin</strong>
            </div>

            <div className={style.field}>
                <span>Loại tài khoản</span>
                <strong>Admin</strong>
            </div>

            <div className={style.account_id}>ID: {admin_account.id}</div>
        </div>
    );
};

export default memo(AdminAccountCard);
