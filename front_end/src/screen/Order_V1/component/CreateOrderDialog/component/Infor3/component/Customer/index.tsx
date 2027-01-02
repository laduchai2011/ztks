import { memo, useRef, useState, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { messageType_enum } from '@src/component/ToastMessage/type';
import {
    useLazy_get_Customer_V1_By_Phone_Query,
    use_upsert_Customer_V1_Mutation,
} from '@src/redux/query/customer_v1_RTK';
import { Account_Field, My_Admin_Field } from '@src/data_struct/account';
import { set__idempotency_key, set__customer_infor, set__is_customer_infor } from '@src/redux/slice/Order_V1';

const Infor3 = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    const selected_my_admin: My_Admin_Field | undefined = useSelector(
        (state: RootState) => state.Global_Slice.selected_my_admin
    );
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const create_status: 'begin' | 'end' = useSelector((state: RootState) => state.Order_V1_Slice.create_status);
    const { customer } = useSelector((state: RootState) => state.Order_V1_Slice.customer_infor);

    const [phone, set__phone] = useState<string>('');
    const [name, set__name] = useState<string>('');
    const [address, set__address] = useState<string>('');

    const [get_Customer_V1_By_Phone] = useLazy_get_Customer_V1_By_Phone_Query();
    const [upsert_Customer_V1] = use_upsert_Customer_V1_Mutation();

    useEffect(() => {
        if (!account) return;
        const phone_t = phone.trim();
        if (phone_t.length === 0) return;

        const timeout = setTimeout(() => {
            get_Customer_V1_By_Phone({ phone: phone_t, account_id: account.id })
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        dispatch(set__customer_infor({ customer: res_data.data }));
                        dispatch(set__is_customer_infor(true));
                    }
                })
                .catch((err) => {
                    console.error(err);
                });
        }, 1000);

        return () => {
            clearTimeout(timeout);
        };
    }, [dispatch, phone, account, get_Customer_V1_By_Phone]);

    useEffect(() => {
        if (create_status === 'begin') {
            // nếu người tạo đơn không đăng ký khách hàng nữa thì bỏ qua
            if (phone.trim().length === 0) {
                dispatch(set__is_customer_infor(true));
                return;
            }
            if (name.trim().length === 0) {
                dispatch(
                    global_set__data__toast_message({
                        message: 'Tên không được để trống !',
                        type: messageType_enum.WARN,
                    })
                );
                return;
            }
            if (address.trim().length === 0) {
                dispatch(
                    global_set__data__toast_message({
                        message: 'Địa chỉ không được để trống !',
                        type: messageType_enum.WARN,
                    })
                );
                return;
            }

            if (!account) return;
            let admin_account_id: string = '';
            if (is_admin) {
                admin_account_id = account.id;
            } else {
                if (selected_my_admin) {
                    admin_account_id = selected_my_admin.admin_account_id;
                }
            }

            if (admin_account_id.trim().length === 0) {
                dispatch(
                    global_set__data__toast_message({
                        message: 'Chưa có thông tin admin !',
                        type: messageType_enum.WARN,
                    })
                );
                return;
            }

            if (!customer) return;

            upsert_Customer_V1({
                phone: phone.trim(),
                name: name.trim(),
                address: address.trim(),
                member_account_id: account.id,
                admin_account_id: admin_account_id,
            })
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        dispatch(set__customer_infor({ customer: res_data.data }));
                        dispatch(set__is_customer_infor(true));
                    }
                })
                .catch((err) => console.error(err));
        }
    }, [
        create_status,
        dispatch,
        customer,
        upsert_Customer_V1,
        phone,
        name,
        address,
        account,
        is_admin,
        selected_my_admin,
    ]);

    const handle_Phone = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        set__phone(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
        dispatch(set__customer_infor({ customer: null }));
        dispatch(set__is_customer_infor(false));
    };

    const handle_Name = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        set__name(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
        dispatch(set__customer_infor({ customer: null }));
        dispatch(set__is_customer_infor(false));
    };

    const handle_Address = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        set__address(value);
        const idempotency_key = crypto.randomUUID();
        dispatch(set__idempotency_key(idempotency_key));
        dispatch(set__customer_infor({ customer: null }));
        dispatch(set__is_customer_infor(false));
    };

    return (
        <div className={style.parent} ref={parent_element}>
            <div>Thông tin khách hàng</div>
            <div>
                <div>
                    <div>Số điện thoại</div>
                    <div>
                        <input value={phone} onChange={(e) => handle_Phone(e)} placeholder="Số điện thoại" />
                    </div>
                </div>
                <div>
                    <div>Tên khách hàng</div>
                    <div>
                        <input value={name} onChange={(e) => handle_Name(e)} placeholder="Tên khách hàng" />
                    </div>
                </div>
                <div>
                    <div>Địa chỉ</div>
                    <div>
                        <input value={address} onChange={(e) => handle_Address(e)} placeholder="Địa chỉ" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(Infor3);
