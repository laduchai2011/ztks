import { memo } from 'react';
import style from './style.module.scss';
import AllMemberView from './component/AllMemberView';
import JoinedMemberView from './component/JoinedMemberView';
import WaitFeedBackView from './component/WaitFeedBackView';
import RefusedMemberView from './component/RefusedMemberView';
import RequireLeaveView from './component/RequireLeaveView';
import RequireResignation from './component/RequireResignation';
import LeavedMemberView from './component/LeavedMemberView';

const Overview = () => {
    return (
        <div className={style.parent}>
            <AllMemberView />
            <JoinedMemberView />
            <WaitFeedBackView />
            <RefusedMemberView />
            <RequireLeaveView />
            <RequireResignation />
            <LeavedMemberView />
        </div>
    );
};

export default memo(Overview);
