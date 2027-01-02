import { FC, memo, useState, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@src/redux';
import { FiLock, FiUnlock } from 'react-icons/fi';
import { CgMathMinus, CgMathPlus } from 'react-icons/cg';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { messageType_enum } from '@src/component/ToastMessage/type';
import { route_enum } from '@src/router/type';
import { Product_Field } from '@src/data_struct/product';
import { Store_Field, Depot_Field, Shop_Field } from '@src/data_struct/shop';
import {
    useLazy_get_Shop_By_Id_Query,
    useLazy_get_Depot_By_Id_Query,
    useLazy_get_Store_By_Id_Query,
} from '@src/redux/query/shop_RTK';
import { useLazy_get_Product_By_Id_Query } from '@src/redux/query/product_RTK';
import { set__idempotency_key, add__inventory_reservation } from '@src/redux/slice/Order_V1';
import { isPositiveInteger } from '@src/utility/string';
import { Create_Order_V1_Inventory_Reservation_Body_Field } from '@src/data_struct/order_v1/body';

const OneProductWithSearch: FC<{ id: string; index: number }> = ({ id, index }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const parent_element = useRef<HTMLDivElement | null>(null);

    const [data, set__data] = useState<Product_Field | null>(null);
    const [store, set__store] = useState<Store_Field | null>(null);
    const [depot, set__depot] = useState<Depot_Field | null>(null);
    const [shop, set__shop] = useState<Shop_Field | null>(null);

    const [order_amount, set__order_amount] = useState<number>(1);
    const [checked, set__checked] = useState<boolean>(false);
    const [is_lock_total, set__is_lock_total] = useState<boolean>(false);

    const [get_Product_By_Id] = useLazy_get_Product_By_Id_Query();
    const [get_Store_By_Id] = useLazy_get_Store_By_Id_Query();
    const [get_Depot_By_Id] = useLazy_get_Depot_By_Id_Query();
    const [get_Shop_By_Id] = useLazy_get_Shop_By_Id_Query();

    const handle_Go_To_Product_Detail = () => {
        navigate(route_enum.PRODUCT_DETAIL + '/' + `${id}`);
    };

    useEffect(() => {
        get_Product_By_Id({ id: id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__data(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Product_By_Id, id]);

    useEffect(() => {
        if (!data) return;
        get_Store_By_Id({ id: data.store_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__store(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Store_By_Id, data]);

    useEffect(() => {
        if (!store) return;
        get_Depot_By_Id({ id: store.depot_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__depot(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Depot_By_Id, store]);

    useEffect(() => {
        if (!depot) return;
        get_Shop_By_Id({ id: depot.shop_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__shop(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Shop_By_Id, depot]);

    const handle_Change_Order_Amount = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.trim();
        if (isPositiveInteger(value)) {
            set__order_amount(parseInt(value, 10));
        } else {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Số lượng phải là 1 số nguyên dương !',
                })
            );
            return;
        }
    };

    const handle_Decrease_Order_Amount = () => {
        if (order_amount > 1) {
            set__order_amount(order_amount - 1);
        }
    };

    const handle_Increase_Order_Amount = () => {
        if (!data) return;
        if (order_amount < data.quantity_in - data.quantity_out) {
            set__order_amount(order_amount + 1);
        }
    };

    const handle_Add_Product_To_Selected = () => {
        if (!data) return;
        if (data.is_lock) {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Sản phẩm đang bị khóa !',
                })
            );
            return;
        }
        const inventory_reservations: Create_Order_V1_Inventory_Reservation_Body_Field = {
            product_id: data.id,
            quantity: order_amount,
            order_v1_id: '',
        };
        dispatch(add__inventory_reservation(inventory_reservations));
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    useEffect(() => {
        if (!parent_element.current) return;
        const parentElement = parent_element.current;
        if (checked) {
            parentElement.classList.add(style.checked);
        } else {
            parentElement.classList.remove(style.checked);
        }
    }, [checked]);

    useEffect(() => {
        if (!data || !shop || !depot || !store) return;
        if (data.is_lock || shop.is_lock || depot.is_lock || store.is_lock) {
            set__is_lock_total(true);
        } else {
            set__is_lock_total(false);
        }
    }, [data, shop, depot, store]);

    if (!data) return;

    return (
        <div className={style.parent} ref={parent_element}>
            <div>
                <div>{index + 1}</div>
                {is_lock_total && <FiLock color="red" size={12} />}
                {!is_lock_total && <FiUnlock color="red" size={12} />}
            </div>
            <div>
                <input checked={checked} onChange={(e) => set__checked(e.target.checked)} type="checkbox" />
            </div>
            <div>
                {data.name} <span>(Tên)</span>
            </div>
            <div>
                {data.quantity_in - data.quantity_out} <span>(Số lượng)</span>
            </div>
            <div>
                {data.unit_price} <span>(Giá)</span>
            </div>
            <div>
                {store?.name} <span>(Gian)</span>
            </div>
            <div>
                {depot?.name} <span>(Kho)</span>
            </div>
            <div>
                {shop?.name} <span>(Cửa hàng)</span>
            </div>
            <div>
                <CgMathMinus onClick={handle_Decrease_Order_Amount} />
                <input value={order_amount} onChange={(e) => handle_Change_Order_Amount(e)} />
                <CgMathPlus onClick={handle_Increase_Order_Amount} />
            </div>
            <div>
                {is_lock_total && <div style={{ color: 'red' }}>Đã khóa</div>}
                {!is_lock_total && <div style={{ color: 'green' }}>Đang mở</div>}
                <span>(Khóa)</span>
            </div>
            <div>
                <div onClick={handle_Add_Product_To_Selected}>Thêm</div>
            </div>
            <div onClick={() => handle_Go_To_Product_Detail()}>Xem</div>
        </div>
    );
};

export default memo(OneProductWithSearch);
