import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { avatarnull } from '@src/utility/string';
import { Team_Member_Field, Team_Field } from '@src/data_struct/team';
import { useLazy_get_Team_By_Id_Query } from '@src/redux/query/team_RTK';

const OneTeam: FC<{ team_member: Team_Member_Field }> = ({ team_member }) => {
    const dispatch = useDispatch<AppDispatch>();

    const [teams, set__teams] = useState<Team_Field | null>(null);

    const [get_Team_By_Id] = useLazy_get_Team_By_Id_Query();

    useEffect(() => {
        get_Team_By_Id({ id: team_member.team_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data?.data) {
                    set__teams(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, get_Team_By_Id]);

    return (
        <div className={style.parent}>
            <div>
                <div>
                    <img src={avatarnull} alt="" />
                </div>
                <div>name</div>
                <div>group name</div>
            </div>
            <div>
                <div>Chọn</div>
            </div>
        </div>
    );
};

export default memo(OneTeam);
