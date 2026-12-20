import { FC, memo, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@src/redux';
import { LuMoveDown, LuMoveUp } from 'react-icons/lu';
import { TbXboxX } from 'react-icons/tb';
import { Admin_Status_Color } from '@src/screen/MyAdmin/util';
import { My_Admin_Statistics_Member, My_Admin_Statistics_Admin_Member } from '@src/data_struct/account';

const RefusedAdminView: FC<{ data: My_Admin_Statistics_Member | My_Admin_Statistics_Admin_Member }> = ({ data }) => {
    const parent_element = useRef<HTMLDivElement>(null);

    const is_statistics_admin_member: boolean = useSelector(
        (state: RootState) => state.Member_V1_Slice.is_statistics_admin_member
    );

    useEffect(() => {
        parent_element.current?.style.setProperty('--icon-background-color', Admin_Status_Color.Refused_Admin);
    }, []);

    const handle_Class_Name_Admin_Negative = (negative_number: number) => {
        if (negative_number < 0) {
            return style.negative;
        }
        return style.positive;
    };

    const handle_Admin_Nagative = (parameter_of_this_time: number, parameter_of_last_time: number) => {
        return parameter_of_this_time - parameter_of_last_time;
    };

    if (is_statistics_admin_member) {
        const data_my_admin_statistics_admin_member = data as My_Admin_Statistics_Admin_Member;
        const admin_nagative_with_week = handle_Admin_Nagative(
            data_my_admin_statistics_admin_member.refused_this_week,
            data_my_admin_statistics_admin_member.refused_last_week
        );
        const admin_nagative_with_month = handle_Admin_Nagative(
            data_my_admin_statistics_admin_member.refused_this_month,
            data_my_admin_statistics_admin_member.refused_last_month
        );

        return (
            <div className={style.parent} ref={parent_element}>
                <div className={style.icon_column}>
                    <div className={style.icon_box}>
                        <TbXboxX size={25} color="white" />
                    </div>
                </div>
                <div className={style.txt_column}>
                    <div>Đã từ chối</div>
                    <div>{data_my_admin_statistics_admin_member.refused}</div>
                    <div>
                        <div className={`${handle_Class_Name_Admin_Negative(admin_nagative_with_week)}`}>
                            {admin_nagative_with_week >= 0 && <LuMoveUp />}
                            {admin_nagative_with_week < 0 && <LuMoveDown />}
                            <div>{`${admin_nagative_with_week} %`}</div>
                        </div>
                        <div>So với tuần trước</div>
                    </div>
                    <div>
                        <div className={`${handle_Class_Name_Admin_Negative(admin_nagative_with_month)}`}>
                            {admin_nagative_with_month >= 0 && <LuMoveUp />}
                            {admin_nagative_with_month < 0 && <LuMoveDown />}
                            <div>{`${admin_nagative_with_month} %`}</div>
                        </div>
                        <div>So với tháng trước</div>
                    </div>
                </div>
            </div>
        );
    } else {
        const data_my_admin_statistics_member = data as My_Admin_Statistics_Member;
        const admin_nagative_with_week = handle_Admin_Nagative(
            data_my_admin_statistics_member.refused_admins_this_week,
            data_my_admin_statistics_member.refused_admins_last_week
        );
        const admin_nagative_with_month = handle_Admin_Nagative(
            data_my_admin_statistics_member.refused_admins_this_month,
            data_my_admin_statistics_member.refused_admins_last_month
        );

        return (
            <div className={style.parent} ref={parent_element}>
                <div className={style.icon_column}>
                    <div className={style.icon_box}>
                        <TbXboxX size={25} color="white" />
                    </div>
                </div>
                <div className={style.txt_column}>
                    <div>Đã từ chối</div>
                    <div>{data_my_admin_statistics_member.refused_admins}</div>
                    <div>
                        <div className={`${handle_Class_Name_Admin_Negative(admin_nagative_with_week)}`}>
                            {admin_nagative_with_week >= 0 && <LuMoveUp />}
                            {admin_nagative_with_week < 0 && <LuMoveDown />}
                            <div>{`${admin_nagative_with_week} %`}</div>
                        </div>
                        <div>So với tuần trước</div>
                    </div>
                    <div>
                        <div className={`${handle_Class_Name_Admin_Negative(admin_nagative_with_month)}`}>
                            {admin_nagative_with_month >= 0 && <LuMoveUp />}
                            {admin_nagative_with_month < 0 && <LuMoveDown />}
                            <div>{`${admin_nagative_with_month} %`}</div>
                        </div>
                        <div>So với tháng trước</div>
                    </div>
                </div>
            </div>
        );
    }
};

export default memo(RefusedAdminView);
