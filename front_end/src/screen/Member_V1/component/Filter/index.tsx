import { memo, useState, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
// import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { CiSearch } from 'react-icons/ci';
// import { MdKeyboardArrowDown } from 'react-icons/md';
import { IoAddOutline } from 'react-icons/io5';
import {
    set__is_show_add_member_v1,
    set__get_my_member_v1_body,
    set__searched_member_v1_ids,
    set__my_admin_search_body,
} from '@src/redux/slice/Member_V1';
import {
    Account_Field,
    // My_Admin_Field,
    My_Admin_Status_Enum,
    My_Admin_Type_Enum,
    My_Admin_Status_Type,
    My_Admin_Type_Type,
} from '@src/data_struct/account';
import { Get_My_Members_V1_Body_Field, My_Admin_Search_Body_Field } from '@src/data_struct/account/body';
import { useLazy_my_Admin_Search_Query } from '@src/redux/query/account_RTK';

const Filter = () => {
    const dispatch = useDispatch<AppDispatch>();
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);

    const get_my_member_v1_body: Get_My_Members_V1_Body_Field = useSelector(
        (state: RootState) => state.Member_V1_Slice.get_my_member_v1_body
    );
    const my_admin_search_body: My_Admin_Search_Body_Field = useSelector(
        (state: RootState) => state.Member_V1_Slice.my_admin_search_body
    );

    const [status, set__status] = useState<My_Admin_Status_Type | 'all'>('all');
    const [type, set__type] = useState<My_Admin_Type_Type | 'all'>('all');
    const [locked, set__locked] = useState<'true' | 'false' | 'all'>('all');
    const [search_text, set__search_text] = useState<string>('');

    const [my_Admin_Search] = useLazy_my_Admin_Search_Query();

    const get_my_member_v1_body_ref = useRef<Get_My_Members_V1_Body_Field | null>(null);
    const my_admin_search_body_ref = useRef<My_Admin_Search_Body_Field | null>(null);
    useEffect(() => {
        get_my_member_v1_body_ref.current = get_my_member_v1_body;
        my_admin_search_body_ref.current = my_admin_search_body;
    }, [get_my_member_v1_body, my_admin_search_body]);
    useEffect(() => {
        if (!get_my_member_v1_body_ref.current) return;
        if (!my_admin_search_body_ref.current) return;

        const cp_get_my_member_v1_body = { ...get_my_member_v1_body_ref.current };
        const cp_my_admin_search_body = { ...my_admin_search_body_ref.current };
        if (status === 'all') {
            cp_get_my_member_v1_body.status = null;
            cp_my_admin_search_body.status = null;
        } else {
            cp_get_my_member_v1_body.status = status;
            cp_my_admin_search_body.status = status;
        }

        if (type === 'all') {
            cp_get_my_member_v1_body.type = null;
            cp_my_admin_search_body.type = null;
        } else {
            cp_get_my_member_v1_body.type = type;
            cp_my_admin_search_body.type = type;
        }

        if (locked === 'all') {
            cp_get_my_member_v1_body.is_lock = null;
            cp_my_admin_search_body.is_lock = undefined;
            cp_my_admin_search_body.is_lock_enabled = false;
        } else if (locked === 'true') {
            cp_get_my_member_v1_body.is_lock = true;
            cp_my_admin_search_body.is_lock = true;
            cp_my_admin_search_body.is_lock_enabled = true;
        } else if (locked === 'false') {
            cp_get_my_member_v1_body.is_lock = false;
            cp_my_admin_search_body.is_lock = false;
            cp_my_admin_search_body.is_lock_enabled = true;
        }

        dispatch(set__get_my_member_v1_body(cp_get_my_member_v1_body));
        dispatch(set__my_admin_search_body(cp_my_admin_search_body));
    }, [dispatch, status, type, locked]);

    const handle_Selected_Status = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value as My_Admin_Status_Type | 'all';
        set__status(value);
    };

    const handle_Selected_Lock = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value as 'true' | 'false' | 'all';
        set__locked(value);
    };

    const handle_Selected_Type = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value as My_Admin_Type_Type | 'all';
        set__type(value);
    };

    const handle_Open_Add_Member = () => {
        dispatch(set__is_show_add_member_v1(true));
    };

    const handle_My_Admin_Search = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Call the API to search for product codes

        set__search_text(value);
    };

    // const clear_Search_Text = () => {
    //     set__search_text('');
    // };

    const timeout_search = useRef<any>(null);
    useEffect(() => {
        if (!is_admin) return;
        if (search_text.trim().length === 0) {
            dispatch(set__searched_member_v1_ids([]));
            return;
        }

        clearTimeout(timeout_search.current);
        timeout_search.current = setTimeout(() => {
            if (!account) return;
            const cp_my_admin_search_body = { ...my_admin_search_body };
            cp_my_admin_search_body.admin_account_id = account.id;
            cp_my_admin_search_body.search_content = search_text.trim();
            my_Admin_Search(cp_my_admin_search_body)
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        const id_array: string[] = [];
                        for (let i: number = 0; i < res_data.data.hits.length; i++) {
                            id_array.push(res_data.data.hits[i]._source.member_account_id);
                        }

                        dispatch(set__searched_member_v1_ids(id_array));
                    } else {
                        dispatch(set__searched_member_v1_ids([]));
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        }, 1000);
    }, [dispatch, search_text, is_admin, account, my_Admin_Search, my_admin_search_body]);

    return (
        <div className={style.parent}>
            <div className={style.filter1}>
                <div className={style.search_container}>
                    <div className={style.search}>
                        <CiSearch size={25} />
                        <input value={search_text} onChange={(e) => handle_My_Admin_Search(e)} placeholder="Tìm kiếm" />
                    </div>
                </div>
                <div className={style.status}>
                    <label htmlFor="filter_select">Trạng thái</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={(e) => handle_Selected_Status(e)} value={status}>
                            <option value={'all'}>Tất cả</option>
                            <option value={My_Admin_Status_Enum.INVITED}>Gửi lời mời</option>
                            <option value={My_Admin_Status_Enum.CANCEL_INVITED}>Hủy yêu cầu rời đi</option>
                            <option value={My_Admin_Status_Enum.JOINED}>Đã tham gia</option>
                            <option value={My_Admin_Status_Enum.REFUSED}>Đã từ trối</option>
                            <option value={My_Admin_Status_Enum.REQUIRED_LEAVE}>Yêu cầu rời đi</option>
                            <option value={My_Admin_Status_Enum.REQUIRED_RESIGNATION}>Xin nghỉ</option>
                            <option value={My_Admin_Status_Enum.LEAVED}>Đã rời đi</option>
                        </select>
                    </div>
                </div>
                <div className={style.lock}>
                    <label htmlFor="filter_lock">Khóa</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={(e) => handle_Selected_Lock(e)} value={locked}>
                            <option value={'all'}>Tất cả</option>
                            <option value={'true'}>Đã khóa</option>
                            <option value={'false'}>Đang mở</option>
                        </select>
                    </div>
                </div>
                <div className={style.type}>
                    <label htmlFor="filter_type">Loại</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={(e) => handle_Selected_Type(e)} value={type}>
                            <option value={'all'}>Tất cả</option>
                            <option value={My_Admin_Type_Enum.WORKER}>Nhân viên</option>
                            <option value={My_Admin_Type_Enum.FREELANCER}>Cộng tác viên</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className={style.filter2}>
                <div onClick={() => handle_Open_Add_Member()}>
                    <IoAddOutline size={25} color="white" />
                    <div>Thêm thành viên</div>
                </div>
            </div>
        </div>
    );
};

export default memo(Filter);
