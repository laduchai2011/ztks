import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { Account_Field, My_Admin_Field, My_Admin_Type_Enum } from '@src/data_struct/account';
import { useLazy_get_Account_With_Id_Query } from '@src/redux/query/account_RTK';
import { handleSrcImage } from '@src/utility/string';

const AdminAccountCard: FC<{ title: string; my_admin: My_Admin_Field }> = ({ title, my_admin }) => {
    const [admin_account, set__admin_account] = useState<Account_Field | undefined>(undefined);

    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();

    useEffect(() => {
        if (!my_admin) return;
        get_Account_With_Id({ id: my_admin.admin_account_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__admin_account(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [my_admin, get_Account_With_Id]);

    if (!admin_account) return;

    return (
        <div className={style.card}>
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

const MemberAccountCard: FC<{ title: string; my_admin: My_Admin_Field }> = ({ title, my_admin }) => {
    const [member_account, set__member_account] = useState<Account_Field | undefined>(undefined);
    const [type_text, set__type_text] = useState<string>('');

    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();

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
        <div className={style.card}>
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

const AccountInformation: FC<{ my_admin: My_Admin_Field }> = ({ my_admin }) => {
    return (
        <div className={style.parent}>
            <AdminAccountCard title="Thông tin Admin" my_admin={my_admin} />
            <MemberAccountCard title="Thông tin thành viên" my_admin={my_admin} />
        </div>
    );
};

export default memo(AccountInformation);
