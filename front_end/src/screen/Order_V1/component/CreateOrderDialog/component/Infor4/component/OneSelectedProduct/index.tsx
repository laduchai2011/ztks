import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@src/redux';
import { route_enum } from '@src/router/type';
import { IoCloseOutline } from 'react-icons/io5';
import { Product_Field } from '@src/data_struct/product';
import { Store_Field, Depot_Field, Shop_Field } from '@src/data_struct/shop';
import { Create_Order_V1_Inventory_Reservation_Body_Field } from '@src/data_struct/order_v1/body';
import { useLazy_get_Product_By_Id_Query } from '@src/redux/query/product_RTK';
import {
    useLazy_get_Shop_By_Id_Query,
    useLazy_get_Depot_By_Id_Query,
    useLazy_get_Store_By_Id_Query,
} from '@src/redux/query/shop_RTK';
import { set__idempotency_key, sub__inventory_reservation } from '@src/redux/slice/Order_V1';

const OneSelectedProduct: FC<{
    inventory_reservation: Create_Order_V1_Inventory_Reservation_Body_Field;
    index: number;
}> = ({ inventory_reservation, index }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [product, set__product] = useState<Product_Field | null>(null);
    const [store, set__store] = useState<Store_Field | null>(null);
    const [depot, set__depot] = useState<Depot_Field | null>(null);
    const [shop, set__shop] = useState<Shop_Field | null>(null);

    const [get_Product_By_Id] = useLazy_get_Product_By_Id_Query();
    const [get_Store_By_Id] = useLazy_get_Store_By_Id_Query();
    const [get_Depot_By_Id] = useLazy_get_Depot_By_Id_Query();
    const [get_Shop_By_Id] = useLazy_get_Shop_By_Id_Query();

    useEffect(() => {
        get_Product_By_Id({ id: inventory_reservation.product_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__product(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Product_By_Id, inventory_reservation.product_id]);

    useEffect(() => {
        if (!product) return;
        get_Store_By_Id({ id: product.store_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__store(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [get_Store_By_Id, product]);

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

    const handle_Delete_Inventory_Reservation = () => {
        dispatch(sub__inventory_reservation({ index: index }));
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    const handle_Go_To_Product_Detail = () => {
        navigate(route_enum.PRODUCT_DETAIL + '/' + `${inventory_reservation.product_id}`);
    };

    return (
        <div className={style.parent}>
            <div>
                <div>{index}</div>
                <IoCloseOutline onClick={handle_Delete_Inventory_Reservation} size={20} />
            </div>
            <div>
                <div>Tên</div>
                <div>{product?.name}</div>
            </div>
            <div>
                <div>Số lượng</div>
                <div>{inventory_reservation.quantity}</div>
            </div>
            <div>
                <div>
                    Giá <span>(Đề xuất)</span>
                </div>
                <div>{product?.unit_price}</div>
            </div>
            <div>
                <div>Sản phẩm</div>
                <div onClick={() => handle_Go_To_Product_Detail()}>Xem</div>
            </div>
            <div>
                <div>Gian hàng</div>
                <div>{store?.name}</div>
            </div>
            <div>
                <div>Kho hàng</div>
                <div>{depot?.name}</div>
            </div>
            <div>
                <div>Cửa hàng</div>
                <div>{shop?.name}</div>
            </div>
        </div>
    );
};

export default memo(OneSelectedProduct);
