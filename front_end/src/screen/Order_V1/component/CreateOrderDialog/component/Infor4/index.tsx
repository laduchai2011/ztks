import { memo, useRef, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { v7 as uuidv7 } from 'uuid';
import { TbBrandProducthunt } from 'react-icons/tb';
import { CiSearch } from 'react-icons/ci';
import { IoCloseOutline } from 'react-icons/io5';
import { SEE_MORE } from '@src/const/text';
import { route_enum } from '@src/router/type';
import { useLazy_get_Random_Products_Query, useLazy_product_Search_Query } from '@src/redux/query/product_RTK';
import { Account_Information_Field } from '@src/data_struct/account';
import { Product_Field } from '@src/data_struct/product';
import OneProduct from './component/OneProduct';
import OneProductWithSearch from './component/OneProductWithSearch';

const Infor4 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    const account_information: Account_Information_Field | undefined = useSelector(
        (state: RootState) => state.App_Slice.account_information
    );

    const seed_ref = useRef<string>(uuidv7());

    const [products, set__products] = useState<Product_Field[]>([]);
    const [cursor, set__cursor] = useState<string | null>(null);
    const [next_cursor, set__next_cursor] = useState<string | null>(null);
    const [has_more, set__has_more] = useState<boolean>(true);

    const [search_text_product, set__search_text_product] = useState<string>('');
    const [searched_product_ids, set__searched_product_ids] = useState<string[]>([]);

    const [product_Search] = useLazy_product_Search_Query();
    const [get_Random_Products] = useLazy_get_Random_Products_Query();

    const timeout_search_product = useRef<any>(null);
    useEffect(() => {
        if (search_text_product.trim().length === 0) {
            set__searched_product_ids([]);
            return;
        }

        clearTimeout(timeout_search_product.current);
        timeout_search_product.current = setTimeout(() => {
            if (!account_information) return;
            product_Search({
                from: 0,
                size: 20,
                is_delete: false,
                store_ids: [],
                search_content: search_text_product,
                account_id: account_information.added_by_id || '', // Replace with actual account ID
            })
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        const id_array: string[] = [];
                        for (let i: number = 0; i < res_data.data.hits.length; i++) {
                            id_array.push(res_data.data.hits[i]._id);
                        }

                        set__searched_product_ids(id_array);
                    } else {
                        set__searched_product_ids([]);
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        }, 1000);
    }, [dispatch, search_text_product, account_information, product_Search]);

    const handle_Product_Search = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Call the API to search for product codes

        set__search_text_product(value);
    };

    useEffect(() => {
        if (!account_information) return;
        const size = 20;

        get_Random_Products({
            account_id: account_information?.added_by_id || '',
            seed: seed_ref.current,
            is_delete: false,
            store_ids: [],
            limit: size,
            cursor,
        })
            .then((res) => {
                const res_data = res.data;

                if (res_data?.is_success && res_data.data) {
                    const products_ = res_data.data;
                    if (cursor === null) {
                        set__products(products_.items);
                    } else {
                        set__products((prev) => [...prev, ...(products_.items || [])]);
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
                console.error('Error fetching random products:', err);
            });
    }, [get_Random_Products, account_information, cursor]);

    const handle_See_More = () => {
        set__cursor(next_cursor);
    };

    const handle_Go_To_Product_Detail = () => {
        navigate(route_enum.PRODUCT_DETAIL + '/' + `${1}`);
    };

    const list_selected_product = [1, 2, 3, 4].map((item, index) => {
        return (
            <div key={index}>
                <div>
                    <div>{index}</div>
                    <IoCloseOutline size={20} />
                </div>
                <div>
                    <div>Tên</div>
                    <div>Tên</div>
                </div>
                <div>
                    <div>Số lượng</div>
                    <div>100</div>
                </div>
                <div>
                    <div>
                        Giá <span>(Đề xuất)</span>
                    </div>
                    <div>1.000.000</div>
                </div>
                <div>
                    <div>Sản phẩm</div>
                    <div onClick={() => handle_Go_To_Product_Detail()}>Xem</div>
                </div>
                <div>
                    <div>Gian hàng</div>
                    <div>Gian VN</div>
                </div>
                <div>
                    <div>Kho hàng</div>
                    <div>kho VN</div>
                </div>
                <div>
                    <div>Cửa hàng</div>
                    <div>Cửa VN</div>
                </div>
            </div>
        );
    });

    // Danh sách sản phẩm ngẫu nhiên
    const list_product = products.map((item, index) => {
        // return (
        //     <div key={index}>
        //         <div>
        //             <div>{index}</div>
        //             <FiLock color="red" size={12} />
        //         </div>
        //         <div>
        //             <input type="checkbox" />
        //         </div>
        //         <div>
        //             {item.name} <span>(Tên)</span>
        //         </div>
        //         <div>
        //             {item.quantity_in - item.quantity_out} <span>(Số lượng)</span>
        //         </div>
        //         <div>
        //             {item.unit_price} <span>(Giá)</span>
        //         </div>
        //         <div>
        //             Gian <span>(Gian)</span>
        //         </div>
        //         <div>
        //             Kho <span>(Kho)</span>
        //         </div>
        //         <div>
        //             Cửa hàng <span>(Cửa hàng)</span>
        //         </div>
        //         <div>
        //             <CgMathMinus />
        //             <input />
        //             <CgMathPlus />
        //         </div>
        //         <div>
        //             Khóa <span>(Khóa)</span>
        //         </div>
        //         <div>
        //             <div>Thêm</div>
        //         </div>
        //         <div onClick={() => handle_Go_To_Product_Detail()}>Xem</div>
        //     </div>
        // );
        return <OneProduct data={item} index={index} />;
    });

    // Danh sách sản phẩm tìm kiếm
    const list_product_search = searched_product_ids.map((item, index) => (
        <OneProductWithSearch key={item} id={item} index={index} />
    ));

    const list_final_product = searched_product_ids.length === 0 ? list_product : list_product_search;

    return (
        <div className={style.parent} ref={parent_element}>
            <div className={style.infor41}>
                <div>
                    <div>
                        <TbBrandProducthunt />
                    </div>
                </div>
                <div>
                    <div>Sản phẩm</div>
                    <div>Chọn sản phẩm cho đơn hàng</div>
                </div>
            </div>
            <div className={style.infor42}>
                <div className={style.infor421}>
                    <div>
                        <div>Tìm kiếm sản phẩm</div>
                        <div>
                            <input
                                value={search_text_product}
                                onChange={(e) => handle_Product_Search(e)}
                                placeholder="Bạn đang tìm gì ?"
                            />
                            <CiSearch />
                        </div>
                    </div>
                </div>
                <div className={style.infor422}>
                    <div>Sản phẩm được chọn</div>
                    <div>{list_selected_product}</div>
                </div>
                <div className={style.infor423}>
                    <div>Danh sách sản phẩm</div>
                    <div>{list_final_product}</div>
                    <div>{has_more && <div onClick={handle_See_More}>{SEE_MORE}</div>}</div>
                </div>
            </div>
        </div>
    );
};

export default memo(Infor4);
