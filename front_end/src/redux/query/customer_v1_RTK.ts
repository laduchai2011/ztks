import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Get_Customer_V1_By_Phone_Body_Field, Upsert_Customer_V1_Body_Field } from '@src/data_struct/customer_v1/body';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';
import { CUSTOMER_V1_API } from '@src/const/api/customer_v1';
import { My_Response_Field } from '@src/data_struct/response';
import { DeviceEnum } from '@src/device/type';

export const customer_v1_RTK = createApi({
    reducerPath: 'customer_v1_RTK',
    baseQuery: fetchBaseQuery({
        baseUrl: '',
        credentials: 'include',
        prepareHeaders: async (headers) => {
            headers.set('x-device-type', DeviceEnum.WEB);
            return headers;
        },
    }),
    tagTypes: ['Customer_V1'],
    endpoints: (builder) => ({
        _get_Customer_V1_By_Phone_: builder.query<
            My_Response_Field<Customer_V1_Field>,
            Get_Customer_V1_By_Phone_Body_Field
        >({
            query: (body) => ({
                url: CUSTOMER_V1_API.GET_CUSTOMER_V1_BY_PHONE,
                method: 'POST',
                body,
            }),
        }),

        _upsert_Customer_V1_: builder.mutation<My_Response_Field<Customer_V1_Field>, Upsert_Customer_V1_Body_Field>({
            query: (body) => ({
                url: CUSTOMER_V1_API.UPSERT_CUSTOMER_V1,
                method: 'POST',
                body,
            }),
            invalidatesTags: (_result) => [{ type: 'Customer_V1', id: _result?.data?.id }],
        }),
    }),
});

export const { useLazy_get_Customer_V1_By_Phone_Query, use_upsert_Customer_V1_Mutation } = customer_v1_RTK;
