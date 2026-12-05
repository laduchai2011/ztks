import { memo, useRef, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { FaLink } from 'react-icons/fa';
import SelectTeam from './component/SelectTeam';
import Customer from './component/Customer';

const Infor3 = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    return (
        <div className={style.parent} ref={parent_element}>
            <div className={style.infor31}>
                <div>
                    <div>
                        <FaLink />
                    </div>
                </div>
                <div>
                    <div>Thông tin liên kết</div>
                    <div>Liên kết các đối tượng liên quan</div>
                </div>
            </div>
            <div className={style.infor32}>
                <SelectTeam />
                <Customer />
            </div>
        </div>
    );
};

export default memo(Infor3);
