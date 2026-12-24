import { memo } from 'react';
import style from './style.module.scss';
import { Account_Field } from '@src/data_struct/account';

interface Props {
    admin: Account_Field;
    member: Account_Field;
}

interface Account_Card_Props {
    title: string;
    data: Account_Field;
}

const AccountCard = ({ title, data }: Account_Card_Props) => {
    return (
        <div className={style.card}>
            <div className={style.card_header}>{title}</div>

            <div className={style.profile}>
                <div className={style.avatar}>
                    {data.avatar ? (
                        <img src={data.avatar} alt={data.first_name + ' ' + data.last_name} />
                    ) : (
                        (data.first_name + ' ' + data.last_name).charAt(0)
                    )}
                </div>

                <div className={style.profile_info}>
                    <div className={style.name}>{data.first_name + ' ' + data.last_name}</div>

                    {/* <div className={style.email}>{data.email}</div> */}
                </div>
            </div>

            <div className={style.field}>
                <span>Văn phòng</span>
                <strong>chuc vu</strong>
            </div>

            <div className={style.field}>
                <span>Loại tài khoản</span>
                <strong>Loại tài khoản</strong>
            </div>

            <div className={style.account_id}>ID: {data.id}</div>
        </div>
    );
};

const AccountInformation = ({ admin, member }: Props) => {
    return (
        <div className={style.parent}>
            <AccountCard title="Thông tin Admin" data={admin} />
            <AccountCard title="Thông tin Member" data={member} />
        </div>
    );
};

export default memo(AccountInformation);
