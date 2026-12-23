import { FC, memo, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { LuMoveDown, LuMoveUp } from 'react-icons/lu';
import { LuSquareSigma } from 'react-icons/lu';
import { Admin_Status_Color } from '@src/screen/MyAdmin/util';
import { My_Admin_Statistics_Member, My_Admin_Statistics_Admin_Member } from '@src/data_struct/account';

const RequireResignation: FC<{ data: My_Admin_Statistics_Member | My_Admin_Statistics_Admin_Member }> = ({ data }) => {
    const parent_element = useRef<HTMLDivElement>(null);

    const is_statistics_admin_member: boolean = useSelector(
        (state: RootState) => state.Member_V1_Slice.is_statistics_admin_member
    );

    useEffect(() => {
        parent_element.current?.style.setProperty(
            '--icon-background-color',
            Admin_Status_Color.Reuire_Resignation_Admin
        );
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
            data_my_admin_statistics_admin_member.required_resignation_this_week,
            data_my_admin_statistics_admin_member.required_resignation_last_week
        );
        const admin_nagative_with_month = handle_Admin_Nagative(
            data_my_admin_statistics_admin_member.required_resignation_this_month,
            data_my_admin_statistics_admin_member.required_resignation_last_month
        );

        return (
            <div className={style.parent} ref={parent_element}>
                <div className={style.icon_column}>
                    <div className={style.icon_box}>
                        <LuSquareSigma size={25} color="white" />
                    </div>
                </div>
                <div className={style.txt_column}>
                    <div>Xin nghỉ</div>
                    <div>{data_my_admin_statistics_admin_member.required_resignation}</div>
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
            data_my_admin_statistics_member.required_resignation_admins_this_week,
            data_my_admin_statistics_member.required_resignation_admins_last_week
        );
        const admin_nagative_with_month = handle_Admin_Nagative(
            data_my_admin_statistics_member.required_resignation_admins_this_month,
            data_my_admin_statistics_member.required_resignation_admins_last_month
        );

        return (
            <div className={style.parent} ref={parent_element}>
                <div className={style.icon_column}>
                    <div className={style.icon_box}>
                        <LuSquareSigma size={25} color="white" />
                    </div>
                </div>
                <div className={style.txt_column}>
                    <div>Xin nghỉ</div>
                    <div>{data_my_admin_statistics_member.required_resignation_admins}</div>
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

export default memo(RequireResignation);
