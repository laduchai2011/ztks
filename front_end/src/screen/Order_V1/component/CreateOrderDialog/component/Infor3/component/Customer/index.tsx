import { memo, useRef, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';

const Infor3 = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    return (
        <div className={style.parent} ref={parent_element}>
            <div>Thông tin khách hàng</div>
            <div>
                <div>
                    <div>Số điện thoại</div>
                    <div>
                        <input placeholder="Số điện thoại" />
                    </div>
                </div>
                <div>
                    <div>Tên khách hàng</div>
                    <div>
                        <input placeholder="Tên khách hàng" />
                    </div>
                </div>
                <div>
                    <div>Địa chỉ</div>
                    <div>
                        <input placeholder="Địa chỉ" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(Infor3);
