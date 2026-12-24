import { memo, useEffect, useRef, useCallback } from 'react';
import style from './style.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@src/redux';
import OneAdmin from './component/OneAdmin';
import OneAdminWithSearch from './component/OneAdminWithSearch';
import { useLazy_get_My_Admin_Query } from '@src/redux/query/account_RTK';
import { Account_Field, My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Admin_Body_Field } from '@src/data_struct/account/body';
import { useInfiniteScroll } from '@src/component/Hook/load_More/useInfiniteScroll';
import { useLoadMore } from '@src/component/Hook/load_More/useLoadMore';

const List = () => {
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    // const selected_my_admin: My_Admin_Field | undefined = useSelector(
    //     (state: RootState) => state.Global_Slice.selected_my_admin
    // );

    const searched_my_admin_ids: string[] = useSelector(
        (state: RootState) => state.My_Admin_Slice.searched_my_admin_ids
    );
    const { is_delete } = useSelector((state: RootState) => state.My_Admin_Slice.filter);

    const get_my_admin_body: Get_My_Admin_Body_Field = useSelector(
        (state: RootState) => state.My_Admin_Slice.get_my_admin_body
    );

    const initializedAdminAccountRef = useRef<string | null>(null);
    const initializedIsDeleteRef = useRef<boolean | null>(null);

    const [get_My_Admin] = useLazy_get_My_Admin_Query();

    // Fetch dữ liệu
    const fetchAdminsV1 = useCallback(
        async (cursor: string | null) => {
            if (account && !is_admin) {
                const cp_get_my_admin_body = { ...get_my_admin_body };
                cp_get_my_admin_body.member_account_id = account.id;
                cp_get_my_admin_body.cursor = cursor;

                try {
                    const res = await get_My_Admin(cp_get_my_admin_body);

                    if (res.error) {
                        console.error('[get_My_Admin] API error:', res.error);
                        throw res.error;
                    }

                    const res_data = res.data;

                    if (res_data?.is_success && res_data.data) {
                        return res_data.data;
                    }

                    throw new Error(res_data?.message || 'API returned unsuccessful response');
                } catch (error) {
                    console.error('[get_My_Admin] fetch error:', error);
                    throw error;
                }
            } else {
                throw new Error('Chưa có account');
            }
        },
        [get_My_Admin, is_admin, account, get_my_admin_body]
    );

    // Quản lý danh sách
    const { items, hasMore, isLoading, loadMore, refresh, clear } = useLoadMore<My_Admin_Field>({
        fetchData: fetchAdminsV1,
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
        if (!account) {
            initializedAdminAccountRef.current = null;
            initializedIsDeleteRef.current = null;
            clear();
            return;
        }

        const adminAccountChanged = initializedAdminAccountRef.current !== account.id;
        const deleteChanged = initializedIsDeleteRef.current !== is_delete;

        if (adminAccountChanged || deleteChanged) {
            initializedAdminAccountRef.current = account.id;
            initializedIsDeleteRef.current = is_delete;

            void refresh();
        }
    }, [account, is_delete, refresh, clear]);

    useEffect(() => {
        void refresh();
    }, [get_my_admin_body, refresh]);

    const list_admin = items.map((item, index) => (
        <OneAdmin key={item.id} ref={index === items.length - 1 ? lastElementRef : undefined} my_admin={item} />
    ));

    const list_admin_search = searched_my_admin_ids.map((item) => {
        return <OneAdminWithSearch key={item} admin_account_id={item} />;
    });

    const list_final = searched_my_admin_ids.length === 0 ? list_admin : list_admin_search;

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
