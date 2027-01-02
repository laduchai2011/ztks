import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { state_props } from '@src/screen/Order_V1/type';
import { Order_V1_Field, Order_V1_Type_Enum, Order_V1_Type_Type } from '@src/data_struct/order_v1';
import { Image_Field } from '@src/data_struct/image';
import { Video_Field } from '@src/data_struct/video';
import { Customer_V1_Field } from '@src/data_struct/customer';
import { Team_Field } from '@src/data_struct/team';
// import { Product_Field } from '@src/data_struct/product';
import { Create_Order_V1_Inventory_Reservation_Body_Field } from '@src/data_struct/order_v1/body';

const initialState: state_props = {
    is_show_order_v1_detail: false,
    order_v1_detail: undefined,

    is_show_create_order_v1: false,

    create_status: 'end',
    idempotency_key: '',

    is_basic_infor: false,
    is_upload_images: false,
    is_upload_videos: false,
    is_team_infor: false,
    is_customer_infor: false,
    // is_product_infor: false,

    basic_infor: {
        title: '',
        content: '',
        type: Order_V1_Type_Enum.PRODUCT,
        money: 0,
    },
    upload_images: {
        urls: [],
    },
    upload_videos: {
        urls: [],
    },
    customer_infor: {
        customer: null,
    },
    team_infor: {
        team: undefined,
    },
    // product_infor: {
    //     products: [],
    // },

    selected_team: undefined,
    store_ids: [],

    searched_product_ids: [],
    inventory_reservations: [],
};

const Order_V1_Slice = createSlice({
    name: 'Order_V1_Slice',
    initialState,
    reducers: {
        // order_V1_detail
        set__is_show_order_v1_detail: (state, action: PayloadAction<boolean>) => {
            state.is_show_order_v1_detail = action.payload;
        },
        set__order_v1_detail: (state, action: PayloadAction<Order_V1_Field>) => {
            state.order_v1_detail = action.payload;
        },

        // status
        set__create_status: (state, action: PayloadAction<'begin' | 'end'>) => {
            state.create_status = action.payload;
        },
        set__idempotency_key: (state, action: PayloadAction<string>) => {
            state.idempotency_key = action.payload;
        },

        // create_order_v1
        set__is_show_create_order_v1: (state, action: PayloadAction<boolean>) => {
            state.is_show_create_order_v1 = action.payload;
        },

        // basic_info
        set__is_basic_infor: (state, action: PayloadAction<boolean>) => {
            state.is_basic_infor = action.payload;
        },
        set__basic_infor: (
            state,
            action: PayloadAction<{ title: string; content: string; type: Order_V1_Type_Type; money: number }>
        ) => {
            state.basic_infor = action.payload;
        },

        // upload_images
        set__is_upload_images: (state, action: PayloadAction<boolean>) => {
            state.is_upload_images = action.payload;
        },
        set__upload_images: (state, action: PayloadAction<{ urls: Image_Field[] }>) => {
            state.upload_images = action.payload;
        },

        // upload_videos
        set__is_upload_videos: (state, action: PayloadAction<boolean>) => {
            state.is_upload_videos = action.payload;
        },
        set__upload_videos: (state, action: PayloadAction<{ urls: Video_Field[] }>) => {
            state.upload_videos = action.payload;
        },

        // customer
        set__is_customer_infor: (state, action: PayloadAction<boolean>) => {
            state.is_customer_infor = action.payload;
        },
        set__customer_infor: (state, action: PayloadAction<{ customer: Customer_V1_Field | null }>) => {
            state.customer_infor = action.payload;
        },

        // customer
        set__is_team_infor: (state, action: PayloadAction<boolean>) => {
            state.is_customer_infor = action.payload;
        },
        set__team_infor: (state, action: PayloadAction<{ team: Team_Field | undefined }>) => {
            state.team_infor = action.payload;
        },

        // // product
        // set__is_product_infor: (state, action: PayloadAction<boolean>) => {
        //     state.is_customer_infor = action.payload;
        // },
        // set__product_infor: (state, action: PayloadAction<{ products: Product_Field[] }>) => {
        //     state.product_infor = action.payload;
        // },

        // selected_team
        set__selected_team: (state, action: PayloadAction<Team_Field | undefined>) => {
            state.selected_team = action.payload;
        },
        set__store_ids: (state, action: PayloadAction<string[]>) => {
            state.store_ids = action.payload;
        },

        // filter
        set__searched_product_ids: (state, action: PayloadAction<string[]>) => {
            state.searched_product_ids = action.payload;
        },

        add__inventory_reservation: (
            state,
            action: PayloadAction<Create_Order_V1_Inventory_Reservation_Body_Field>
        ) => {
            state.inventory_reservations = [...state.inventory_reservations, action.payload];
        },

        sub__inventory_reservation: (state, action: PayloadAction<{ index: number }>) => {
            state.inventory_reservations = state.inventory_reservations.filter(
                (item, index) => index !== action.payload.index
            );
        },
    },
});

export const {
    // order_V1_detail
    set__is_show_order_v1_detail,
    set__order_v1_detail,

    // create_order_v1
    set__is_show_create_order_v1,

    // status
    set__create_status,
    set__idempotency_key,

    // basic_info
    set__is_basic_infor,
    set__basic_infor,

    // upload_images
    set__is_upload_images,
    set__upload_images,

    // upload_videos
    set__is_upload_videos,
    set__upload_videos,

    // customer_info
    set__is_customer_infor,
    set__customer_infor,

    // team_info
    set__is_team_infor,
    set__team_infor,

    // // product_info
    // set__is_product_infor,
    // set__product_infor,

    // selected_team
    set__selected_team,
    set__store_ids,

    // filter
    set__searched_product_ids,

    add__inventory_reservation,
    sub__inventory_reservation,
} = Order_V1_Slice.actions;

export default Order_V1_Slice.reducer;
