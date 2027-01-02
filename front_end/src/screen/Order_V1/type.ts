import { Order_V1_Field, Order_V1_Type_Type } from '@src/data_struct/order_v1';
import { Image_Field } from '@src/data_struct/image';
import { Video_Field } from '@src/data_struct/video';
import { Team_Field } from '@src/data_struct/team';
import { Customer_V1_Field } from '@src/data_struct/customer';
// import { Product_Field } from '@src/data_struct/product';
import { Create_Order_V1_Inventory_Reservation_Body_Field } from '@src/data_struct/order_v1/body';

export interface state_props {
    is_show_order_v1_detail: boolean;
    order_v1_detail?: Order_V1_Field;

    is_show_create_order_v1: boolean;

    create_status: 'begin' | 'end';
    idempotency_key: string;

    is_basic_infor: boolean;
    is_upload_images: boolean;
    is_upload_videos: boolean;
    is_team_infor: boolean;
    is_customer_infor: boolean;
    // is_product_infor: boolean;

    basic_infor: {
        title: string;
        content: string;
        type: Order_V1_Type_Type;
        money: number;
    };
    upload_images: {
        urls: Image_Field[];
    };
    upload_videos: {
        urls: Video_Field[];
    };
    customer_infor: {
        customer: Customer_V1_Field | null;
    };
    team_infor: {
        team?: Team_Field;
    };
    // product_infor: {
    //     products: Product_Field[];
    // };

    selected_team?: Team_Field;
    store_ids: string[];

    searched_product_ids: string[];

    inventory_reservations: Create_Order_V1_Inventory_Reservation_Body_Field[];
}
