import { useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { MEMBER } from '@src/const/text';
import ToolBar from '@src/screen/ToolBar';
import { select_enum } from '@src/router/type';
import GlobalLoading from '@src/Global/GlobalLoading';
import GlobalToastMessage from '@src/Global/GlobalToastMessage';
import Overview from './component/Overview';
import Filter from './component/Filter';
import List from './component/List';
import AddMemberV1 from './component/AddMemberV1';

const Member_V1 = () => {
    const navigate = useNavigate();

    const is_show: boolean = useSelector((state: RootState) => state.Tool_Bar_Slice.is_show);
    const is_max_show: boolean = useSelector((state: RootState) => state.Tool_Bar_Slice.is_max_show);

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

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <div className={style.parent}>
            <div className={style.main}>
                <div className={`${style.toolbar} ${hand_Is_Show()} ${hand_Is_Max_Show()}`}>
                    <ToolBar selected={select_enum.MEMBER_V1} />
                </div>
                <div className={`${style.main1} ${hand_Is_Show()} ${hand_Is_Max_Show()}`}>
                    <div>
                        <div className={style.header}>{MEMBER}</div>
                        <Overview />
                        <Filter />
                        <List />
                    </div>
                </div>
                <div>
                    <GlobalLoading />
                    <GlobalToastMessage />
                    <AddMemberV1 />
                </div>
            </div>
        </div>
    );
};

export default Member_V1;
