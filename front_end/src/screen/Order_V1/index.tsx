import { useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
// import { route_enum } from '@src/router/type';
import { ORDER } from '@src/const/text';
import ToolBar from '@src/screen/ToolBar';
import { select_enum } from '@src/router/type';
import GlobalLoading from '@src/Global/GlobalLoading';
import GlobalToastMessage from '@src/Global/GlobalToastMessage';
import Header from './component/Header';
import Overview from './component/Overview';
import Filter from './component/Filter';
import List from './component/List';
import OrderDetailDialog from './component/OrderDetailDialog';
import CreateOrderDialog from './component/CreateOrderDialog';

const Order_V1 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const my_id = sessionStorage.getItem('myId');

    const is_show: boolean = useSelector((state: RootState) => state.Tool_Bar_Slice.is_show);
    const is_max_show: boolean = useSelector((state: RootState) => state.Tool_Bar_Slice.is_max_show);

    useEffect(() => {
        // if (my_id === null) {
        //     navigate(route_enum.SIGNIN);
        // }

        return () => {
            dispatch(
                global_set__data__toast_message({
                    message: '',
                    type: undefined,
                })
            );
        };
    }, [navigate, my_id, dispatch]);

    const hand_Is_Show = () => {
        if (is_show) {
            return style.is_show;
        }
        return;
    };

    const hand_Is_Max_Show = () => {
        if (is_max_show && is_show) {
            return style.is_max_show;
        }
        return;
    };

    return (
        <div className={style.parent}>
            <div className={style.main}>
                <div className={`${style.toolbar} ${hand_Is_Show()} ${hand_Is_Max_Show()}`}>
                    <ToolBar selected={select_enum.ORDER_V1} />
                </div>
                <div className={`${style.main1} ${hand_Is_Show()} ${hand_Is_Max_Show()}`}>
                    <div>
                        {/* <div className={style.header}>{ORDER}</div> */}
                        <Header />
                        <Overview />
                        <Filter />
                        <List />
                    </div>
                </div>
                <div>
                    <GlobalLoading />
                    <GlobalToastMessage />
                    <OrderDetailDialog />
                    <CreateOrderDialog />
                </div>
            </div>
        </div>
    );
};

export default Order_V1;
