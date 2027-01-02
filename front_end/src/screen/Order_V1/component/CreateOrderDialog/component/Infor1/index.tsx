import { memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { FaCreditCard } from 'react-icons/fa6';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { messageType_enum } from '@src/component/ToastMessage/type';
import TextEditor from '@src/component/TextEditor';
import { Order_V1_Type_Enum, Order_V1_Type_Type } from '@src/data_struct/order_v1';
import { isPositiveInteger } from '@src/utility/string';
import { set__idempotency_key, set__basic_infor, set__is_basic_infor } from '@src/redux/slice/Order_V1';

const Infor1 = () => {
    const dispatch = useDispatch<AppDispatch>();

    const create_status: 'begin' | 'end' = useSelector((state: RootState) => state.Order_V1_Slice.create_status);

    const [title, set__title] = useState<string>('');
    const [content, set__content] = useState<string>('');
    const [type, set__type] = useState<Order_V1_Type_Type>(Order_V1_Type_Enum.PRODUCT);
    const [money, set__money] = useState<string>('');

    useEffect(() => {
        if (create_status === 'begin') {
            if (title.trim().length === 0) {
                dispatch(
                    global_set__data__toast_message({
                        message: 'Tiêu đề không được để trống !',
                        type: messageType_enum.WARN,
                    })
                );
                return;
            }
            dispatch(set__basic_infor({ title: title, content: content, type: type, money: Number(money) }));
            dispatch(set__is_basic_infor(true));
        }
    }, [create_status, dispatch, title, content, type, money]);

    const handle_Title = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        set__title(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    const handle_Content = (value: string) => {
        set__content(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    const handle_Selected_Order_Type = (event: React.ChangeEvent<HTMLSelectElement>) => {
        set__type(event.target.value as Order_V1_Type_Type);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    const handle_Money = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (!isPositiveInteger(value)) {
            dispatch(
                global_set__data__toast_message({
                    message: 'Tiền phải là số nguyên dương !',
                    type: messageType_enum.WARN,
                })
            );
            return;
        }
        set__money(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
    };

    return (
        <div className={style.parent}>
            <div className={style.infor11}>
                <div>
                    <div>
                        <div>
                            <FaCreditCard size={35} color="white" />
                        </div>
                    </div>
                </div>
                <div>
                    <div>Tạo đơn hàng mới</div>
                    <div>Nhập thông tin đơn hàng</div>
                </div>
            </div>
            <div className={style.infor12}>
                <div>
                    Tiêu đề <span>*</span>
                </div>
                <div>
                    <div>
                        <input
                            value={title}
                            onChange={(e) => handle_Title(e)}
                            placeholder="Nhập tiêu đề"
                            maxLength={255}
                        />
                        <div>0/255</div>
                    </div>
                </div>
            </div>
            <div className={style.infor13}>
                <div>
                    Nội dung <span>*</span>
                </div>
                <div>
                    <div>
                        <TextEditor onChange={(value) => handle_Content(value)} />
                    </div>
                </div>
            </div>
            <div className={style.infor14}>
                <div>
                    <div>
                        <div>
                            Loại đơn <span>*</span>
                        </div>
                        <div>
                            <select value={type} id="order_type" onChange={handle_Selected_Order_Type}>
                                <option value={Order_V1_Type_Enum.PRODUCT}>{Order_V1_Type_Enum.PRODUCT}</option>
                                <option value={Order_V1_Type_Enum.SERVICE}>{Order_V1_Type_Enum.SERVICE}</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <div>
                            Tổng giá trị <span>*</span>
                        </div>
                        <div>
                            <div>
                                <input value={money} onChange={(e) => handle_Money(e)} placeholder="Tổng số tiền" />
                            </div>
                            <div>VND</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(Infor1);
