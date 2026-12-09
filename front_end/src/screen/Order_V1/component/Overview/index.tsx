import { memo } from 'react';
import style from './style.module.scss';
import AllOrderView from './component/AllOrderView';
import SuccessOrderView from './component/SuccessOrderView';
import UnFinishedOrderView from './component/UnFinishedOrderView';
import FailureOrderView from './component/FailureOrderView';
import DeletedOrderView from './component/DeletedOrderView';
import AllMoneyView from './component/AllMoneyView';

const Overview = () => {
    return (
        <div className={style.parent}>
            <AllOrderView />
            <SuccessOrderView />
            <UnFinishedOrderView />
            <FailureOrderView />
            <DeletedOrderView />
            <AllMoneyView />
        </div>
    );
};

export default memo(Overview);
