import { memo, useEffect, useRef, useCallback, useState } from 'react';
import style from './style.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@src/redux';
import OneMember from './component/OneMember';
import OneMemberWithSearch from './component/OneMemberWithSearch';
import { useLazy_get_My_Members_V1_Query } from '@src/redux/query/account_RTK';
import { Account_Field, My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Members_V1_Body_Field } from '@src/data_struct/account/body';
import { useInfiniteScroll } from '@src/component/Hook/load_More/useInfiniteScroll';
import { useLoadMore } from '@src/component/Hook/load_More/useLoadMore';

const List = () => {
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    const selected_my_admin: My_Admin_Field | undefined = useSelector(
        (state: RootState) => state.Global_Slice.selected_my_admin
    );

    const searched_member_v1_ids: string[] = useSelector(
        (state: RootState) => state.Member_V1_Slice.searched_member_v1_ids
    );
    const { is_delete } = useSelector((state: RootState) => state.Member_V1_Slice.filter);

    const get_my_member_v1_body: Get_My_Members_V1_Body_Field = useSelector(
        (state: RootState) => state.Member_V1_Slice.get_my_member_v1_body
    );

    const initializedAdminAccountRef = useRef<string | null>(null);
    const initializedIsDeleteRef = useRef<boolean | null>(null);

    const [admin_account_id, set__admin_account_id] = useState<string>('');

    const [get_My_Members_V1] = useLazy_get_My_Members_V1_Query();

    useEffect(() => {
        if (!account) return;

        if (is_admin) {
            set__admin_account_id(account.id);
        } else {
            if (!selected_my_admin) return;
            set__admin_account_id(selected_my_admin.admin_account_id);
        }
    }, [account, is_admin, selected_my_admin]);

    // Fetch dữ liệu
    const fetchMembersV1 = useCallback(
        async (cursor: string | null) => {
            const cp_get_my_member_v1_body = { ...get_my_member_v1_body };
            cp_get_my_member_v1_body.admin_account_id = admin_account_id;
            cp_get_my_member_v1_body.cursor = cursor;
            const res = await get_My_Members_V1(cp_get_my_member_v1_body);

            const res_data = res.data;

            if (res_data?.is_success && res_data.data) {
                return res_data.data;
            }

            throw new Error(res_data?.message || 'API returned unsuccessful response');
        },
        [get_My_Members_V1, admin_account_id, get_my_member_v1_body]
    );

    // Quản lý danh sách
    const { items, hasMore, isLoading, loadMore, refresh, clear } = useLoadMore<My_Admin_Field>({
        fetchData: fetchMembersV1,
    });

    // Infinite scroll sử dụng window viewport
    const { lastElementRef } = useInfiniteScroll({
        loadMore,
        hasMore,
        isLoading,
        root: null,
        threshold: 300,
    });

    // Khởi tạo dữ liệu khi admin_account_id thay đổi
    useEffect(() => {
        if (admin_account_id.length === 0) {
            initializedAdminAccountRef.current = null;
            initializedIsDeleteRef.current = null;
            clear();
            return;
        }

        const adminAccountChanged = initializedAdminAccountRef.current !== admin_account_id;
        const deleteChanged = initializedIsDeleteRef.current !== is_delete;

        if (adminAccountChanged || deleteChanged) {
            initializedAdminAccountRef.current = admin_account_id;
            initializedIsDeleteRef.current = is_delete;

            void refresh();
        }
    }, [admin_account_id, is_delete, refresh, clear]);

    useEffect(() => {
        void refresh();
    }, [get_my_member_v1_body, refresh]);

    const list_member = items.map((item, index) => (
        <OneMember key={item.id} ref={index === items.length - 1 ? lastElementRef : undefined} my_admin={item} />
    ));

    const list_member_search = searched_member_v1_ids.map((item) => {
        return <OneMemberWithSearch key={item} member_account_id={item} />;
    });

    const list_final = searched_member_v1_ids.length === 0 ? list_member : list_member_search;

    return (
        <div className={style.parent}>
            {list_final}

            {isLoading && <div className={style.loading}>Đang tải sản phẩm...</div>}

            {!hasMore && items.length > 0 && <div className={style.end}>Đã tải hết sản phẩm</div>}

            {!isLoading && items.length === 0 && <div className={style.empty}>Không có sản phẩm</div>}
        </div>
    );
};

export default memo(List);
