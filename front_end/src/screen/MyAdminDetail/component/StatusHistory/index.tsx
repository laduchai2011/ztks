import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useParams } from 'react-router-dom';
import { SEE_MORE } from '@src/const/text';
import { My_Admin_Change_Field } from '@src/data_struct/account';
import { useLazy_get_My_Admin_Changes_By_FK_Query } from '@src/redux/query/account_RTK';

const StatusHistory = () => {
    const { id } = useParams<{ id: string }>();

    const [my_admin_changes, set__my_admin_changes] = useState<My_Admin_Change_Field[]>([]);

    const [get_My_Admin_Changes_By_Fk] = useLazy_get_My_Admin_Changes_By_FK_Query();

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const res = await get_My_Admin_Changes_By_Fk({ my_admin_id: id });
                const res_data = res.data;
                console.log('get_My_Admin_Changes_By_Fk', res_data);
                if (res_data?.is_success && res_data.data) {
                    set__my_admin_changes(res_data.data.items);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();
    }, [id, get_My_Admin_Changes_By_Fk]);

    return (
        <div className={style.parent}>
            <div className={style.header}>Lịch sử thay đổi trạng thái</div>

            {my_admin_changes.length === 0 ? (
                <div className={style.empty}>Chưa có lịch sử thay đổi trạng thái.</div>
            ) : (
                <div className={style.timeline}>
                    {my_admin_changes.map((item, index) => (
                        <div className={style.item} key={index}>
                            <div className={style.dot} />

                            <div className={style.content}>
                                <strong>{item.status}</strong>

                                <span>{new Date(item.create_time).toLocaleString('vi-VN')}</span>

                                <span>Người thực hiện: {item.member_account_id}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <div>
                <div>{SEE_MORE}</div>
            </div>
        </div>
    );
};

export default memo(StatusHistory);
