import { BASE_URL } from './base_url';

const isProduct = process.env.NODE_ENV === 'production';
const apiString = isProduct ? '' : '/api';

export const ACCOUNT_API = {
    SIGNUP: `${BASE_URL}${apiString}/service__account/mutate/signup`,
    SIGNIN: `${BASE_URL}${apiString}/service__account/mutate/signin`,
    SIGNOUT: `${BASE_URL}${apiString}/service__account/mutate/signout`,
    // ADD_MEMBER: `${BASE_URL}${apiString}/service_account/mutate/addMember`,
    GET_ALL_MEMBERS: `${BASE_URL}${apiString}/service__account/query/get_all_members`,
    GET_ACCOUNT_WITH_ID: `${BASE_URL}${apiString}/service__account/query/get_account_with_id`,
    GET_REPLY_ACCOUNTS: `${BASE_URL}${apiString}/service__account/query/get_reply_accounts`,
    GET_NOT_REPLY_ACCOUNTS: `${BASE_URL}${apiString}/service__account/query/get_not_reply_accounts`,
    CREATE_REPLY_ACCOUNT: `${BASE_URL}${apiString}/service__account/mutate/create_reply_account`,
    GET_ACCOUNT_RECEIVE_MESSAGE: `${BASE_URL}${apiString}/service__account/query/get_account_receive_message`,
    CREATE_ACCOUNT_RECEIVE_MESSAGE: `${BASE_URL}${apiString}/service__account/mutate/create_account_receive_message`,
    UPDATE_ACCOUNT_RECEIVE_MESSAGE: `${BASE_URL}${apiString}/service__account/mutate/update_account_receive_message`,
    GET_MEMBERS: `${BASE_URL}${apiString}/service__account/query/get_members`,
    ADD_MEMBERV1: `${BASE_URL}${apiString}/service__account/mutate/add_member_v1`,
    FORGET_PASSWORD: `${BASE_URL}${apiString}/service__account/mutate/forget_password`,
    CHECK_FORGET_PASSWORD: `${BASE_URL}${apiString}/service__account/query/check_forget_password`,
    GET_MY_RECOMMEND: `${BASE_URL}${apiString}/service__account/query/get_my_recommend`,
    ADD_YOUR_RECOMMEND: `${BASE_URL}${apiString}/service__account/mutate/add_your_recommend`,
    LEAVE_ALL_ACCOUNT_RECEIVE_MESSAGE: `${BASE_URL}${apiString}/service__account/mutate/leave_all_account_receive_message`,
    LEAVE_ADMIN: `${BASE_URL}${apiString}/service__account/mutate/leave_admin`,

    // my_admin
    GET_MY_MEMBERS_V1: `${BASE_URL}${apiString}/service__account/query/get_my_members_v1`,
    GET_MY_ADMIN: `${BASE_URL}${apiString}/service__account/query/get_my_admin`,
    GET_MY_ADMIN_BY_ID: `${BASE_URL}${apiString}/service__account/query/get_my_admin_by_id`,
    GET_MY_MEMBER_V1_BY_MEMBER_ACCOUNT_ID: `${BASE_URL}${apiString}/service__account/query/get_my_member_v1_by_member_account_id`,
    GET_MY_ADMIN_BY_FK: `${BASE_URL}${apiString}/service__account/query/get_my_admin_by_fk`,
    GET_MY_ADMIN_CHANGES_BY_FK: `${BASE_URL}${apiString}/service__account/query/get_my_admin_changes_by_fk`,
    ADMIN_CREATE_INVITATION: `${BASE_URL}${apiString}/service__account/mutate/admin_create_invitation`,
    ADMIN_CANCEL_INVITATION: `${BASE_URL}${apiString}/service__account/mutate/admin_cancel_invitation`,
    MEMBER_JOIN: `${BASE_URL}${apiString}/service__account/mutate/member_join`,
    MEMBER_REFUSE: `${BASE_URL}${apiString}/service__account/mutate/member_refuse`,
    ADMIN_REQUIRE_LEAVE: `${BASE_URL}${apiString}/service__account/mutate/admin_require_leave`,
    ADMIN_CANCEL_REQUIRE_LEAVE: `${BASE_URL}${apiString}/service__account/mutate/admin_cancel_require_leave`,
    MEMBER_REQUIRE_RESIGNATION: `${BASE_URL}${apiString}/service__account/mutate/member_require_resignation`,
    MEMBER_CANCEL_REQUIRE_RESIGNATION: `${BASE_URL}${apiString}/service__account/mutate/member_cancel_require_resignation`,
    MEMBER_AGREE_REQUIRE_LEAVE: `${BASE_URL}${apiString}/service__account/mutate/member_agree_require_leave`,
    ADMIN_AGREE_REQUIRE_RESIGNATION: `${BASE_URL}${apiString}/service__account/mutate/admin_agree_require_resignation`,

    // my_admin statistics
    GET_MY_ADMIN_STATISTICS_ADMIN: `${BASE_URL}${apiString}/service__account/query/get_my_admin_statistics_admin`,
    GET_MY_ADMIN_STATISTICS_MEMBER: `${BASE_URL}${apiString}/service__account/query/get_my_admin_statistics_member`,
    GET_MY_ADMIN_STATISTICS_ADMIN_MEMBER: `${BASE_URL}${apiString}/service__account/query/get_my_admin_statistics_admin_member`,

    // my_admin search
    MY_ADMIN_SEARCH: `${BASE_URL}${apiString}/service__account/query/my_admin_search`,
};
