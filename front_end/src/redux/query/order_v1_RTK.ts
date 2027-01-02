import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Order_V1_Field } from '@src/data_struct/order_v1';
import {
    Create_Order_V1_Body_Field,
    Create_Order_V1_Inventory_Reservation_Body_Field,
    Create_Order_V1_Service_Body_Field,
} from '@src/data_struct/order_v1/body';
import { ORDER_V1_API } from '@src/const/api/order_v1';
import { My_Response_Field } from '@src/data_struct/response';
import { DeviceEnum } from '@src/device/type';

export const order_v1_RTK = createApi({
    reducerPath: 'order_v1_RTK',
    baseQuery: fetchBaseQuery({
        baseUrl: '',
        credentials: 'include',
        prepareHeaders: async (headers) => {
            headers.set('x-device-type', DeviceEnum.WEB);
            return headers;
        },
    }),
    tagTypes: ['Orders_V1', 'Order_V1', 'All_Order_V1_Status'],
    endpoints: (builder) => ({
        _create_Order_V1_: builder.mutation<
            My_Response_Field<Order_V1_Field>,
            {
                create_order_v1_body: Create_Order_V1_Body_Field;
                payload: Create_Order_V1_Service_Body_Field[] | Create_Order_V1_Inventory_Reservation_Body_Field[];
            }
        >({
            query: (body) => ({
                url: ORDER_V1_API.CREATE_ORDER_V1,
                method: 'POST',
                body,
            }),
            invalidatesTags: [{ type: 'Order_V1', id: 'LIST' }],
        }),
    }),
});

export const { use_create_Order_V1_Mutation } = order_v1_RTK;
