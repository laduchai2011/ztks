import { memo, useEffect } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { global_set__data__toast_message, global_set__is_loading } from '@src/redux/slice/Global';
import { messageType_enum } from '@src/component/ToastMessage/type';
import {
    set__create_status,
    set__is_basic_infor,
    set__is_upload_images,
    set__is_upload_videos,
    set__is_team_infor,
    set__is_customer_infor,
    // set__is_product_infor,
} from '@src/redux/slice/Order_V1';
import { Account_Field, My_Admin_Field } from '@src/data_struct/account';
import { Order_V1_Type_Enum } from '@src/data_struct/order_v1';
import {
    Create_Order_V1_Body_Field,
    Create_Order_V1_Inventory_Reservation_Body_Field,
    Create_Order_V1_Service_Body_Field,
} from '@src/data_struct/order_v1/body';

const CreateBtn = () => {
    const dispatch = useDispatch<AppDispatch>();
    // const parent_element = useRef<HTMLDivElement | null>(null);

    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    const selected_my_admin: My_Admin_Field | undefined = useSelector(
        (state: RootState) => state.Global_Slice.selected_my_admin
    );
    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);

    const create_status: 'begin' | 'end' = useSelector((state: RootState) => state.Order_V1_Slice.create_status);
    const idempotency_key: string = useSelector((state: RootState) => state.Order_V1_Slice.idempotency_key);

    const is_basic_infor: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_basic_infor);
    const is_upload_images: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_upload_images);
    const is_upload_videos: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_upload_videos);
    const is_team_infor: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_team_infor);
    const is_customer_infor: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_customer_infor);
    // const is_product_infor: boolean = useSelector((state: RootState) => state.Order_V1_Slice.is_product_infor);

    const { title, content, type, money } = useSelector((state: RootState) => state.Order_V1_Slice.basic_infor);
    const { urls: image_urls } = useSelector((state: RootState) => state.Order_V1_Slice.upload_images);
    const { urls: video_urls } = useSelector((state: RootState) => state.Order_V1_Slice.upload_videos);
    const { team: team } = useSelector((state: RootState) => state.Order_V1_Slice.team_infor);
    const { customer: customer } = useSelector((state: RootState) => state.Order_V1_Slice.customer_infor);
    // const { products: products } = useSelector((state: RootState) => state.Order_V1_Slice.product_infor);

    const inventory_reservations: Create_Order_V1_Inventory_Reservation_Body_Field[] = useSelector(
        (state: RootState) => state.Order_V1_Slice.inventory_reservations
    );

    useEffect(() => {
        if (!account) return;
        if (
            create_status === 'begin' &&
            is_basic_infor &&
            is_upload_images &&
            is_upload_videos &&
            is_team_infor &&
            is_customer_infor
            // is_product_infor
        ) {
            if (!team) {
                dispatch(
                    global_set__data__toast_message({
                        message: 'Vui lòng chọn nhóm',
                        type: messageType_enum.WARN,
                    })
                );
                return;
            }

            const create_order_v1_body: Create_Order_V1_Body_Field = {
                title: title,
                content: content,
                idempotency_key: idempotency_key,
                type: type,
                sales_team_id: team.id,
                created_account_id: account.id,
                admin_account_id: '',
                money: money,
                images: image_urls,
                videos: video_urls,
                customer_v1_id: customer ? customer.id : null,
            };

            let payload:
                | Create_Order_V1_Inventory_Reservation_Body_Field[]
                | Create_Order_V1_Service_Body_Field[]
                | null = null;

            switch (type) {
                case Order_V1_Type_Enum.PRODUCT: {
                    payload = inventory_reservations;
                    break;
                }
                case Order_V1_Type_Enum.SERVICE: {
                    //statements;
                    break;
                }
                default: {
                    //statements;
                    break;
                }
            }

            console.log(payload);
        }
    }, [
        dispatch,
        account,
        create_status,
        idempotency_key,
        is_basic_infor,
        is_upload_images,
        is_upload_videos,
        is_team_infor,
        is_customer_infor,
        // is_product_infor,
        title,
        content,
        type,
        money,
        image_urls,
        video_urls,
        team,
        customer,
        inventory_reservations,
    ]);

    const handle_Begin_Create = () => {
        dispatch(set__create_status('begin'));
    };

    return (
        <div className={style.parent}>
            <div className={style.btn} onClick={() => handle_Begin_Create()}>
                Tạo đơn hàng
            </div>
        </div>
    );
};

export default memo(CreateBtn);
