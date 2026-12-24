import { memo } from 'react';
import style from './style.module.scss';

interface Props {
    title: string;
    onBack: () => void;
}

const Header = ({ title, onBack }: Props) => {
    return (
        <div className={style.parent}>
            <button onClick={onBack} className={style.back}>
                ←
            </button>

            <div className={style.title}>{title}</div>
        </div>
    );
};

export default memo(Header);
