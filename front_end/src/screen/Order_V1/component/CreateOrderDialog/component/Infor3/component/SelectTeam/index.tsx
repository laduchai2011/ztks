import { memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md';
import { avatarnull } from '@src/utility/string';
import { SEE_MORE } from '@src/const/text';
import { Team_Member_Field } from '@src/data_struct/team';
import { useLazy_get_My_Team_Members_Query } from '@src/redux/query/team_RTK';
import { Account_Field } from '@src/data_struct/account';
import OneTeam from './component/OneTeam';

const SelectTeam = () => {
    const dispatch = useDispatch<AppDispatch>();

    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const [team_members, set__team_members] = useState<Team_Member_Field[]>([]);
    const limit = 15;
    const [cursor, set__cursor] = useState<string | undefined>(undefined);
    const [next_cursor, set__next_cursor] = useState<string | undefined>(undefined);
    const [has_more, set__has_more] = useState<boolean>(false);

    const [get_My_Team_Members] = useLazy_get_My_Team_Members_Query();
    // const [get_Team_By_Id] = useLazy_get_Team_By_Id_Query();

    useEffect(() => {
        if (!account) return;
        get_My_Team_Members({ cursor: cursor, limit: limit, account_id: account.id! })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data?.data) {
                    if (!cursor) {
                        set__team_members(res_data.data.items);
                    } else {
                        set__team_members((prev) => [...prev, ...(res_data.data?.items ?? [])]);
                    }
                    set__next_cursor(res_data.data?.next_cursor || undefined);
                    set__has_more(res_data.data.items.length === limit);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [dispatch, get_My_Team_Members, cursor, account]);

    const handle_See_More = () => {
        if (!has_more) return;
        if (!next_cursor) return;
        set__cursor(next_cursor);
    };

    const list_team_member = team_members.map((item, index) => {
        return (
            // <div>
            //     <div>
            //         <div>
            //             <img src={avatarnull} alt="" />
            //         </div>
            //         <div>name</div>
            //         <div>group name</div>
            //     </div>
            //     <div>
            //         <div>Chọn</div>
            //     </div>
            // </div>
            <OneTeam key={index} team_member={item} />
        );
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
                                <img src={avatarnull} alt="" />
                            </div>
                            <div>name</div>
                            <div>group name</div>
                        </div>
                        <div>
                            <div>
                                <MdKeyboardArrowDown size={20} />
                            </div>
                        </div>
                    </div>
                    {list_team_member}
                </div>
                <div>{has_more && <div onClick={() => handle_See_More()}>{SEE_MORE}</div>}</div>
            </div>
        </div>
    );
};

export default memo(SelectTeam);
