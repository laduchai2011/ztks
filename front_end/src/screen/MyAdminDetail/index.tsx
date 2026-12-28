import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useNavigate, useParams } from 'react-router-dom';
import Header from './component/Header';
import StatusOverview from './component/StatusOverview';
import AccountInformation from './component/AccountInformation';
import NewContentHistory from './component/NewContentHistory';
import RelationshipInformation from './component/RelationshipInformation';
import StatusActions from './component/StatusActions';
import StatusHistory from './component/StatusHistory';
import { My_Admin_Field } from '@src/data_struct/account';
import { useLazy_get_My_Admin_By_Id_Query } from '@src/redux/query/account_RTK';

const MyAdminDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [my_admin, set__my_admin] = useState<My_Admin_Field | null>(null);

    const [get_My_Admin_By_Id] = useLazy_get_My_Admin_By_Id_Query();

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const res = await get_My_Admin_By_Id({ id: id });
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__my_admin(res_data.data);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();
    }, [id, get_My_Admin_By_Id]);

    // if (loading) {
    //     return <div className={style.loading}>Đang tải dữ liệu...</div>;
    // }

    if (!my_admin) {
        return <div className={style.empty}>Không tìm thấy quan hệ My Admin.</div>;
    }

    return (
        <div className={style.parent}>
            <Header title="Chi tiết quan hệ Admin" onBack={() => navigate(-1)} />

            <div className={style.main}>
                <StatusOverview my_admin={my_admin} />
                <StatusActions my_admin={my_admin} />
                <NewContentHistory my_admin={my_admin} />
                <AccountInformation my_admin={my_admin} />
                <RelationshipInformation my_admin={my_admin} />
                <StatusHistory />
            </div>
        </div>
    );
};

export default memo(MyAdminDetail);
