import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useParams } from 'react-router-dom';
import { SEE_MORE } from '@src/const/text';
import { My_Admin_Change_Field } from '@src/data_struct/account';
import { useLazy_get_My_Admin_Changes_By_FK_Query } from '@src/redux/query/account_RTK';

const StatusHistory = () => {
    const { id } = useParams<{ id: string }>();

    const [my_admin_changes, set__my_admin_changes] = useState<My_Admin_Change_Field[]>([]);
    const [cursor, set__cursor] = useState<string | null>(null);
    const [next_cursor, set__next_cursor] = useState<string | null>(null);
    const [has_more, set__has_more] = useState<boolean>(true);

    const [get_My_Admin_Changes_By_Fk] = useLazy_get_My_Admin_Changes_By_FK_Query();

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const res = await get_My_Admin_Changes_By_Fk({ my_admin_id: id });
                const res_data = res.data;

                if (res_data?.is_success && res_data.data) {
                    const my_admin_changes_ = res_data.data;
                    if (cursor === null) {
                        set__my_admin_changes(my_admin_changes_.items);
                    } else {
                        set__my_admin_changes((prev) => [...prev, ...(my_admin_changes_.items || [])]);
                    }
                    if (res_data.data.next_cursor) {
                        set__next_cursor(res_data.data.next_cursor);
                        set__has_more(true);
                    } else {
                        set__has_more(true);
                    }
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();
    }, [id, get_My_Admin_Changes_By_Fk, cursor]);

    const handle_See_More = () => {
        set__cursor(next_cursor);
    };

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
            <div className={style.seeMore}>
                <div>{has_more && <div onClick={handle_See_More}>{SEE_MORE}</div>}</div>
            </div>
        </div>
    );
};

export default memo(StatusHistory);
