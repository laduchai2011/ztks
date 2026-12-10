import { memo, useEffect, useRef, useCallback } from 'react';
import style from './style.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@src/redux';
import { v7 as uuidv7 } from 'uuid';
import OneMember from './component/OneMember';
import OneMemberWithSearch from './component/OneMemberWithSearch';
import { useLazy_get_Random_Products_Query } from '@src/redux/query/product_RTK';
import { Account_Information_Field } from '@src/data_struct/account';
import { Product_Field } from '@src/data_struct/product';
import { useInfiniteScroll } from '@src/component/Hook/load_More/useInfiniteScroll';
import { useLoadMore } from '@src/component/Hook/load_More/useLoadMore';

const List = () => {
    const account_information: Account_Information_Field | undefined = useSelector(
        (state: RootState) => state.App_Slice.account_information
    );

    const searched_member_v1_ids: string[] = useSelector(
        (state: RootState) => state.Member_V1_Slice.searched_member_v1_ids
    );
    const { is_delete } = useSelector((state: RootState) => state.Member_V1_Slice.filter);

    // Giữ seed ổn định trong suốt vòng đời component
    const seed_ref = useRef<string>(uuidv7());

    const initializedAccountRef = useRef<string | null>(null);
    const initializedIsDeleteRef = useRef<boolean | null>(null);

    const [get_Random_Products] = useLazy_get_Random_Products_Query();

    const account_id = account_information?.added_by_id;

    // Fetch dữ liệu
    const fetchProduct = useCallback(
        async (cursor: string | null) => {
            if (!account_id) {
                throw new Error('Account ID is not available');
            }

            const res = await get_Random_Products({
                account_id,
                seed: seed_ref.current,
                is_delete: is_delete,
                store_ids: [],
                limit: 20,
                cursor,
            });

            const res_data = res.data;

            if (res_data?.is_success && res_data.data) {
                return res_data.data;
            }

            throw new Error(res_data?.message || 'API returned unsuccessful response');
        },
        [get_Random_Products, account_id, is_delete]
    );

    // Quản lý danh sách
    const { items, hasMore, isLoading, loadMore, refresh, clear } = useLoadMore<Product_Field>({
        fetchData: fetchProduct,
    });

    // Infinite scroll sử dụng window viewport
    const { lastElementRef } = useInfiniteScroll({
        loadMore,
        hasMore,
        isLoading,
        root: null,
        threshold: 300,
    });

    // Khởi tạo dữ liệu khi account thay đổi
    useEffect(() => {
        if (!account_id) {
            initializedAccountRef.current = null;
            initializedIsDeleteRef.current = null;
            clear();
            return;
        }

        const accountChanged = initializedAccountRef.current !== account_id;
        const lockChanged = initializedIsDeleteRef.current !== is_delete;

        if (accountChanged || lockChanged) {
            initializedAccountRef.current = account_id;
            initializedIsDeleteRef.current = is_delete;

            void refresh();
        }
    }, [account_id, is_delete, refresh, clear]);

    const list_member = items.map((item, index) => <OneMember key={item.id} />);

    // Danh sách sản phẩm tìm kiếm
    const list_member_search = searched_member_v1_ids.map((item) => <OneMemberWithSearch key={item} />);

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
