import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useNavigate, useParams } from 'react-router-dom';
import Header from './component/Header';
import StatusOverview from './component/StatusOverview';
import AccountInformation from './component/AccountInformation';
import RelationshipInformation from './component/RelationshipInformation';
import StatusActions from './component/StatusActions';
import StatusHistory from './component/StatusHistory';
import { Account_Field } from '@src/data_struct/account';
import { My_Admin_Field, My_Admin_Status_Type } from '@src/data_struct/account';
import { useLazy_get_My_Admin_By_Id_Query } from '@src/redux/query/account_RTK';

const MyAdminDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [my_admin, set__my_admin] = useState<My_Admin_Field | null>(null);

    const [admin_account, set__admin_account] = useState<Account_Field | undefined>(undefined);
    const [member_account, set__member_account] = useState<Account_Field | undefined>(undefined);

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

    const handleChangeStatus = async (status: My_Admin_Status_Type) => {
        if (!my_admin) return;

        // TODO: Gọi API cập nhật trạng thái.
        // Chỉ cập nhật UI sau khi API thành công.
    };

    // if (loading) {
    //     return <div className={style.loading}>Đang tải dữ liệu...</div>;
    // }

    if (!my_admin) {
        return <div className={style.empty}>Không tìm thấy quan hệ My Admin.</div>;
    }

    return (
        <div className={style.parent}>
            <Header title="Chi tiết quan hệ My Admin" onBack={() => navigate(-1)} />

            <div className={style.main}>
                <StatusOverview data={my_admin} />

                <StatusActions status={my_admin.status} onChange={handleChangeStatus} />

                {admin_account && member_account && (
                    <AccountInformation admin={admin_account} member={member_account} />
                )}

                <RelationshipInformation data={my_admin} />

                <StatusHistory />
            </div>
        </div>
    );
};

export default memo(MyAdminDetail);
