import { FC, memo } from 'react';
import style from './style.module.scss';
import { My_Admin_Field } from '@src/data_struct/account';
import AdminAccountCard from './component/AdminAccountCard';
import MemberAccountCard from './component/MemberAccountCard';

const AccountInformation: FC<{ my_admin: My_Admin_Field }> = ({ my_admin }) => {
    return (
        <div className={style.parent}>
            <AdminAccountCard title="Thông tin Admin" my_admin={my_admin} />
            <MemberAccountCard title="Thông tin thành viên" my_admin={my_admin} />
        </div>
    );
};

export default memo(AccountInformation);
