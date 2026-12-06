import { FC, memo, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@src/redux';
import { FiLock, FiUnlock } from 'react-icons/fi';
import { CgMathMinus, CgMathPlus } from 'react-icons/cg';
import { route_enum } from '@src/router/type';
import { Product_Field } from '@src/data_struct/product';
import { Store_Field, Depot_Field, Shop_Field } from '@src/data_struct/shop';
import {
    useLazy_get_Shop_By_Id_Query,
    useLazy_get_Depot_By_Id_Query,
    useLazy_get_Store_By_Id_Query,
} from '@src/redux/query/shop_RTK';
import { useLazy_get_Product_By_Id_Query } from '@src/redux/query/product_RTK';

const OneProductWithSearch: FC<{ id: string; index: number }> = ({ id, index }) => {
    const navigate = useNavigate();
    // const dispatch = useDispatch<AppDispatch>();

    const [data, set__data] = useState<Product_Field | null>(null);
    const [store, set__store] = useState<Store_Field | null>(null);
    const [depot, set__depot] = useState<Depot_Field | null>(null);
    const [shop, set__shop] = useState<Shop_Field | null>(null);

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

    if (!data) return;

    return (
        <div className={style.parent}>
            <div>
                <div>{index + 1}</div>
                <FiLock color="red" size={12} />
            </div>
            <div>
                <input type="checkbox" />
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
                <CgMathMinus />
                <input />
                <CgMathPlus />
            </div>
            <div>
                Khóa <span>(Khóa)</span>
            </div>
            <div>
                <div>Thêm</div>
            </div>
            <div onClick={() => handle_Go_To_Product_Detail()}>Xem</div>
        </div>
    );
};

export default memo(OneProductWithSearch);
