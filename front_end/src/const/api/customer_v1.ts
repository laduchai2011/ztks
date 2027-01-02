import { BASE_URL } from './base_url';

const isProduct = process.env.NODE_ENV === 'production';
const apiString = isProduct ? '' : '/api';

export const CUSTOMER_V1_API = {
    GET_CUSTOMER_V1_BY_PHONE: `${BASE_URL}${apiString}/service__customer_v1/query/get_customer_v1_by_phone`,
    UPSERT_CUSTOMER_V1: `${BASE_URL}${apiString}/service__customer_v1/mutate/upsert_customer_v1`,
};
