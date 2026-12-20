import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import AllMemberView from './component/AllMemberView';
import JoinedMemberView from './component/JoinedMemberView';
import WaitFeedBackView from './component/WaitFeedBackView';
import RefusedMemberView from './component/RefusedMemberView';
import RequireLeaveView from './component/RequireLeaveView';
import RequireResignation from './component/RequireResignation';
import LeavedMemberView from './component/LeavedMemberView';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import {
    useLazy_get_My_Admin_Statistics_Admin_Member_Query,
    useLazy_get_My_Admin_Statistics_Admin_Query,
    // useLazy_get_My_Admin_Statistics_Member_Query,
} from '@src/redux/query/account_RTK';
import {
    Account_Field,
    My_Admin_Field,
    My_Admin_Statistics_Admin,
    My_Admin_Statistics_Admin_Member,
} from '@src/data_struct/account';

const Overview = () => {
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);
    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    const is_statistics_admin_member: boolean = useSelector(
        (state: RootState) => state.Member_V1_Slice.is_statistics_admin_member
    );

    const [statistics_admin, set__statistics_admin] = useState<My_Admin_Statistics_Admin | undefined>(undefined);
    const [statistics_admin_member, set__statistics_admin_member] = useState<
        My_Admin_Statistics_Admin_Member | undefined
    >(undefined);

    const [get_My_Admin_Statistics_Admin] = useLazy_get_My_Admin_Statistics_Admin_Query();
    // const [get_My_Admin_Statistics_Member] = useLazy_get_My_Admin_Statistics_Member_Query();
    const [get_My_Admin_Statistics_Admin_Member] = useLazy_get_My_Admin_Statistics_Admin_Member_Query();

    useEffect(() => {
        if (!account) return;
        if (is_admin) {
            if (is_statistics_admin_member) {
                get_My_Admin_Statistics_Admin_Member({ admin_account_id: account.id, member_account_id: '' })
                    .then((res) => {
                        const res_data = res.data;
                        console.log('get_My_Admin_Statistics_Admin_Member', res_data);
                        if (res_data?.is_success && res_data.data) {
                            set__statistics_admin_member(res_data.data);
                        }
                    })
                    .catch((err) => {
                        console.error(err);
                    });
            } else {
                get_My_Admin_Statistics_Admin({ admin_account_id: account.id })
                    .then((res) => {
                        const res_data = res.data;
                        console.log('get_My_Admin_Statistics_Admin', res_data);
                        if (res_data?.is_success && res_data.data) {
                            set__statistics_admin(res_data.data);
                        }
                    })
                    .catch((err) => {
                        console.error(err);
                    });
            }
        }
    }, [
        account,
        is_admin,
        is_statistics_admin_member,
        get_My_Admin_Statistics_Admin_Member,
        get_My_Admin_Statistics_Admin,
    ]);

    useEffect(() => {
        if (!statistics_admin) return;
        console.log('statistics_admin', statistics_admin);
    }, [statistics_admin]);

    if (!is_statistics_admin_member) {
        if (!statistics_admin) return;
        return (
            <div className={style.parent}>
                <AllMemberView data={statistics_admin} />
                <JoinedMemberView data={statistics_admin} />
                <WaitFeedBackView data={statistics_admin} />
                <RefusedMemberView data={statistics_admin} />
                <RequireLeaveView data={statistics_admin} />
                <RequireResignation data={statistics_admin} />
                <LeavedMemberView data={statistics_admin} />
            </div>
        );
    } else {
        if (!statistics_admin_member) return;
        return (
            <div className={style.parent}>
                <AllMemberView data={statistics_admin_member} />
                <JoinedMemberView data={statistics_admin_member} />
                <WaitFeedBackView data={statistics_admin_member} />
                <RefusedMemberView data={statistics_admin_member} />
                <RequireLeaveView data={statistics_admin_member} />
                <RequireResignation data={statistics_admin_member} />
                <LeavedMemberView data={statistics_admin_member} />
            </div>
        );
    }
};

export default memo(Overview);
