import { memo, useState, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md';
import { avatarnull } from '@src/utility/string';
import { SEE_MORE } from '@src/const/text';
import { Team_Member_Field } from '@src/data_struct/team';
import { useLazy_get_My_Team_Members_Query, useLazy_get_Team_Leader_Query } from '@src/redux/query/team_RTK';
import { useLazy_get_Account_With_Id_Query } from '@src/redux/query/account_RTK';
import { Account_Field } from '@src/data_struct/account';
import { Team_Field } from '@src/data_struct/team';
import { handleSrcImage } from '@src/utility/string';
import OneTeam from './component/OneTeam';
import { useLazy_get_Store_Ids_By_Team_Id_Query } from '@src/redux/query/shop_RTK';
import { set__store_ids } from '@src/redux/slice/Order_V1';

const SelectTeam = () => {
    const dispatch = useDispatch<AppDispatch>();
    const list_team_member_element = useRef<HTMLDivElement | null>(null);

    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);
    const selected_team: Team_Field | undefined = useSelector((state: RootState) => state.Order_V1_Slice.selected_team);

    const [team_members, set__team_members] = useState<Team_Member_Field[]>([]);
    const limit = 3;
    const [cursor, set__cursor] = useState<string | undefined>(undefined);
    const [next_cursor, set__next_cursor] = useState<string | undefined>(undefined);
    const [has_more, set__has_more] = useState<boolean>(false);
    const [is_show_list_team_member, set__is_show_list_team_member] = useState<boolean>(false);

    const [selected_leader_account, set__selected_leader_account] = useState<Account_Field | undefined>(undefined);

    const [get_My_Team_Members] = useLazy_get_My_Team_Members_Query();
    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();
    const [get_Team_Leader] = useLazy_get_Team_Leader_Query();
    const [get_Store_Ids_By_Team_Id] = useLazy_get_Store_Ids_By_Team_Id_Query();

    useEffect(() => {
        if (!account) return;
        get_My_Team_Members({ cursor: cursor, limit: limit, account_id: account.id! })
            .then((res) => {
                const res_data = res.data;

                if (res_data?.is_success && res_data.data) {
                    if (!cursor) {
                        set__team_members(res_data.data.items);
                    } else {
                        set__team_members((prev) => [...prev, ...(res_data.data?.items ?? [])]);
                    }
                    if (res_data.data.next_cursor) {
                        set__next_cursor(res_data.data.next_cursor);
                        set__has_more(true);
                    } else {
                        set__has_more(false);
                    }
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, get_My_Team_Members, cursor, account]);

    useEffect(() => {
        async function get_Infor() {
            try {
                if (!selected_team) return;
                const res_team_leader = await get_Team_Leader({ team_id: selected_team.id });
                const res_data_team_leader = res_team_leader.data;
                if (res_data_team_leader?.is_success && res_data_team_leader.data) {
                    const res_account = await get_Account_With_Id({ id: res_data_team_leader.data.account_id });
                    const res_data_account = res_account.data;
                    if (res_data_account?.is_success && res_data_account.data) {
                        set__selected_leader_account(res_data_account.data);
                    }
                }
            } catch (error) {
                console.error(error);
            }
        }

        get_Infor();
    }, [selected_team, get_Team_Leader, get_Account_With_Id]);

    useEffect(() => {
        if (!selected_team) return;
        get_Store_Ids_By_Team_Id({ team_id: selected_team.id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    dispatch(set__store_ids(res_data.data));
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, get_Store_Ids_By_Team_Id, cursor, selected_team]);

    useEffect(() => {
        if (!list_team_member_element) return;
        const listTeamMemberElement = list_team_member_element.current;
        if (is_show_list_team_member) {
            listTeamMemberElement?.classList.add(style.show);
        } else {
            listTeamMemberElement?.classList.remove(style.show);
        }
    }, [is_show_list_team_member]);

    const handle_See_More = () => {
        if (!has_more) return;
        if (!next_cursor) return;
        set__cursor(next_cursor);
    };

    const handle_Show_List_Team_Member = () => {
        set__is_show_list_team_member(!is_show_list_team_member);
    };

    const list_team_member = team_members.map((item, index) => {
        return <OneTeam key={index} team_member={item} />;
    });

    return (
        <div className={style.parent}>
            <div>
                Thực hiện trên nhóm bán hàng nào ? <span>*</span>
            </div>
            <div>
                <div>
                    <div>
                        <div>
                            <div>
                                <img
                                    src={
                                        selected_leader_account?.avatar
                                            ? handleSrcImage(selected_leader_account.avatar)
                                            : avatarnull
                                    }
                                    alt=""
                                />
                            </div>
                            {selected_leader_account ? (
                                <div>
                                    {selected_leader_account.first_name + ' ' + selected_leader_account.last_name}
                                </div>
                            ) : (
                                <div>Chưa có nhóm trưởng</div>
                            )}
                            {selected_team ? <div>{selected_team.name}</div> : <div>Chưa có nhóm</div>}
                        </div>
                        <div>
                            <div>
                                {!is_show_list_team_member && (
                                    <MdKeyboardArrowDown onClick={handle_Show_List_Team_Member} size={20} />
                                )}
                                {is_show_list_team_member && (
                                    <MdKeyboardArrowUp onClick={handle_Show_List_Team_Member} size={20} />
                                )}
                            </div>
                        </div>
                    </div>
                    <div ref={list_team_member_element}>{list_team_member}</div>
                </div>
                <div>
                    {has_more && is_show_list_team_member && <div onClick={() => handle_See_More()}>{SEE_MORE}</div>}
                </div>
            </div>
        </div>
    );
};

export default memo(SelectTeam);
