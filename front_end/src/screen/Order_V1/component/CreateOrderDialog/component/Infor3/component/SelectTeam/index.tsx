import { memo, useRef, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md';
import { avatarnull } from '@src/utility/string';
import { SEE_MORE } from '@src/const/text';

const SelectTeam = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    const [teams, set__teams] = useState<number[]>([1, 2]);

    const handle_See_More = () => {
        set__teams((prev) => [...prev, 1]);
    };

    const list_team = teams.map((item, index) => {
        return (
            <div>
                <div>
                    <div>
                        <img src={avatarnull} alt="" />
                    </div>
                    <div>name</div>
                    <div>group name</div>
                </div>
                <div>
                    <div>Chọn</div>
                </div>
            </div>
        );
    });

    return (
        <div className={style.parent}>
            <div>
                Thực hiện trên nhóm bán hàng nào ? <span>*</span>
            </div>
            <div>
                <div>
                    <div>
                        <div>
                            <div>
                                <img src={avatarnull} alt="" />
                            </div>
                            <div>name</div>
                            <div>group name</div>
                        </div>
                        <div>
                            <div>
                                <MdKeyboardArrowDown size={20} />
                            </div>
                        </div>
                    </div>
                    {list_team}
                </div>
                <div>
                    <div onClick={() => handle_See_More()}>{SEE_MORE}</div>
                </div>
            </div>
        </div>
    );
};

export default memo(SelectTeam);
