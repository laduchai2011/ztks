import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@src/redux';
import { avatarnull } from '@src/utility/string';
import { Account_Field } from '@src/data_struct/account';
import { Team_Member_Field, Team_Field } from '@src/data_struct/team';
import { useLazy_get_Team_By_Id_Query, useLazy_get_Team_Leader_Query } from '@src/redux/query/team_RTK';
import { useLazy_get_Account_With_Id_Query } from '@src/redux/query/account_RTK';
import { handleSrcImage } from '@src/utility/string';
import { set__idempotency_key, set__selected_team } from '@src/redux/slice/Order_V1';

const OneTeam: FC<{ team_member: Team_Member_Field }> = ({ team_member }) => {
    const dispatch = useDispatch<AppDispatch>();

    const [team, set__team] = useState<Team_Field | null>(null);
    const [leader_account, set__leader_account] = useState<Account_Field | undefined>(undefined);

    const [get_Team_By_Id] = useLazy_get_Team_By_Id_Query();
    const [get_Team_Leader] = useLazy_get_Team_Leader_Query();
    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();

    useEffect(() => {
        get_Team_By_Id({ id: team_member.team_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data?.data) {
                    set__team(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, get_Team_By_Id, team_member]);

    useEffect(() => {
        async function get_Infor() {
            try {
                if (!team) return;
                const res_team_leader = await get_Team_Leader({ team_id: team.id });
                const res_data_team_leader = res_team_leader.data;
                if (res_data_team_leader?.is_success && res_data_team_leader.data) {
                    const res_account = await get_Account_With_Id({ id: res_data_team_leader.data.account_id });
                    const res_data_account = res_account.data;
                    if (res_data_account?.is_success && res_data_account.data) {
                        set__leader_account(res_data_account.data);
                    }
                }
            } catch (error) {
                console.error(error);
            }
        }

        get_Infor();
    }, [team, get_Team_Leader, get_Account_With_Id]);

    const handle_Selected_Team = () => {
        if (!team) return;
        dispatch(set__selected_team(team));
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    if (!team) return;

    return (
        <div className={style.parent}>
            <div>
                <div>
                    <img src={leader_account?.avatar ? handleSrcImage(leader_account.avatar) : avatarnull} alt="" />
                </div>
                <div>{leader_account?.first_name + ' ' + leader_account?.last_name}</div>
                <div>{team.name}</div>
            </div>
            <div>
                <div onClick={() => handle_Selected_Team()}>Chọn</div>
            </div>
        </div>
    );
};

export default memo(OneTeam);
