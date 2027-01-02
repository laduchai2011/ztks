import { useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { ORDER } from '@src/const/text';

const Header = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);

    return (
        <div className={style.parent}>
            <div className={style.header}>{ORDER}</div>
            {!is_admin && (
                <div className={style.options}>
                    <select id="admin" name="admin">
                        <option value="">-- Tất cả --</option>
                        <option value="admin_1">Admin 1</option>
                        <option value="admin_2">Admin 2</option>
                        <option value="admin_3">Admin 3</option>
                    </select>
                </div>
            )}
        </div>
    );
};

export default Header;
