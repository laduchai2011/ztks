import { FC, memo, Ref } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { RootState, AppDispatch } from '@src/redux';
// import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { route_enum } from '@src/router/type';
// import { Product_Field } from '@src/data_struct/product';
// import { My_Admin_Field } from '@src/data_struct/account';
// import { handleSrcImage } from '@src/utility/string';
import { avatarnull } from '@src/utility/string';

const OneMember = () => {
    const navigate = useNavigate();
    // const dispatch = useDispatch<AppDispatch>();

    const handle_Go_To_Product_Detail = () => {
        navigate(route_enum.PRODUCT_DETAIL + '/' + `${1}`);
    };

    return (
        <div className={style.parent} onClick={() => handle_Go_To_Product_Detail()}>
            <div className={style.empty_img}>Chưa có hình ảnh</div>
            <img src={avatarnull} alt="avatar" />
            <div className={style.name}>Ten</div>
            <div className={style.description}>description</div>
            <div className={style.infor}>
                <span>Hình ảnh (images)</span>
                <span>Thước phim (videos)</span>
                <span>Số lượng (quantity)</span>
                <span>Giá (price)</span>
            </div>
        </div>
    );
};

export default memo(OneMember);
