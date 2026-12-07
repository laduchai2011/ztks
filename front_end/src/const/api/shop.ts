import { BASE_URL } from './base_url';

const isProduct = process.env.NODE_ENV === 'production';
const apiString = isProduct ? '' : '/api';

export const SHOP_API = {
    GET_SHOP_BY_ID: `${BASE_URL}${apiString}/service__shop/query/get_shop_by_id`,
    GET_DEPOT_BY_ID: `${BASE_URL}${apiString}/service__shop/query/get_depot_by_id`,
    GET_STORE_BY_ID: `${BASE_URL}${apiString}/service__shop/query/get_store_by_id`,
    GET_MY_SHOPS: `${BASE_URL}${apiString}/service__shop/query/get_my_shops`,
    GET_MY_DEPOTS: `${BASE_URL}${apiString}/service__shop/query/get_my_depots`,
    GET_MY_STORES: `${BASE_URL}${apiString}/service__shop/query/get_my_stores`,
    GET_LATEST_SHOP_PAY_WITH_SHOP_ID: `${BASE_URL}${apiString}/service__shop/query/get_latest_shop_pay_with_shop_id`,
    GET_STORE_IDS_BY_TEAM_ID: `${BASE_URL}${apiString}/service__shop/query/get_store_ids_by_team_id`,
    CREATE_SHOP: `${BASE_URL}${apiString}/service__shop/mutate/create_shop`,
    CREATE_DEPOT: `${BASE_URL}${apiString}/service__shop/mutate/create_depot`,
    CREATE_STORE: `${BASE_URL}${apiString}/service__shop/mutate/create_store`,
    EDIT_SHOP: `${BASE_URL}${apiString}/service__shop/mutate/edit_shop`,
    EDIT_DEPOT: `${BASE_URL}${apiString}/service__shop/mutate/edit_depot`,
    EDIT_STORE: `${BASE_URL}${apiString}/service__shop/mutate/edit_store`,
    DELETE_SHOP: `${BASE_URL}${apiString}/service__shop/mutate/delete_shop`,
    DELETE_DEPOT: `${BASE_URL}${apiString}/service__shop/mutate/delete_depot`,
    DELETE_STORE: `${BASE_URL}${apiString}/service__shop/mutate/delete_store`,
    GET_SHOP_ROLE_STATISTICS_FOR_ONE_TEAM: `${BASE_URL}${apiString}/service__shop/query/get_shop_role_statistics_for_one_team`,
    GET_SHOP_ROLE_FOR_ONE_ACCOUNT: `${BASE_URL}${apiString}/service__shop/query/get_shop_role_for_one_account`,
    GET_DEPOT_ROLE_STATISTICS_FOR_ONE_TEAM: `${BASE_URL}${apiString}/service__shop/query/get_depot_role_statistics_for_one_team`,
    GET_DEPOT_ROLE_FOR_ONE_ACCOUNT: `${BASE_URL}${apiString}/service__shop/query/get_depot_role_for_one_account`,
    GET_TEAM_SHOPS: `${BASE_URL}${apiString}/service__shop/query/get_team_shops`,
    GET_TEAM_SHOP_DEPOTS: `${BASE_URL}${apiString}/service__shop/query/get_team_shop_depots`,
    GET_TEAM_SHOP_DEPOT_STORES: `${BASE_URL}${apiString}/service__shop/query/get_team_shop_depot_stores`,
    ADD_TEAM_SHOP: `${BASE_URL}${apiString}/service__shop/mutate/add_team_shop`,
    LOCK_TEAM_SHOP: `${BASE_URL}${apiString}/service__shop/mutate/lock_team_shop`,
    ADD_TEAM_SHOP_DEPOT: `${BASE_URL}${apiString}/service__shop/mutate/add_team_shop_depot`,
    LOCK_TEAM_SHOP_DEPOT: `${BASE_URL}${apiString}/service__shop/mutate/lock_team_shop_depot`,
    ADD_TEAM_SHOP_DEPOT_STORE: `${BASE_URL}${apiString}/service__shop/mutate/add_team_shop_depot_store`,
    LOCK_TEAM_SHOP_DEPOT_STORE: `${BASE_URL}${apiString}/service__shop/mutate/lock_team_shop_depot_store`,
    STORE_SEARCH: `${BASE_URL}${apiString}/service__shop/query/store_search`,
};
