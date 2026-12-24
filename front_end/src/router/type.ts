import {
    HOME,
    SIGNUP,
    SIGNIN,
    SIGNOUT,
    FORGET_PASSWORD,
    MESSAGE,
    SUPPORT_ROOM,
    PROFILE,
    NOTE,
    OA,
    OA_SETTING,
    ORDER,
    ORDER_V1,
    ACCOUNT_RECEIVE_MESSAGE,
    MANAGE_AGENT,
    MEMBER,
    WALLET,
    BANK,
    POST,
    REGISTER_POST,
    LEAVE,
    STATISTICS,
    DASH_BOARD,
    CHECK_IN_OUT,
    CHECK_IN_OUT_MANAGER,
    SHOP,
    TEAM,
    TEAM_DETAIL,
    PRODUCT,
    CREATE_PRODUCT,
    PRODUCT_DETAIL,
    EDIT_PRODUCT,
    CREATE_PRODUCT_CODE,
    ADMIN,
    ADMIN_DETAIL,
} from '@src/const/text';

const _HOME = HOME;
const _SIGNUP = SIGNUP;
const _SIGNIN = SIGNIN;
const _SIGNOUT = SIGNOUT;
const _FORGET_PASSWORD = FORGET_PASSWORD;
const _MESSAGE = MESSAGE;
const _MESSAGE1 = MESSAGE;
const _SUPPORT_ROOM = SUPPORT_ROOM;
const _NOTE = NOTE;
const _PROFILE = PROFILE;
const _OA = OA;
const _OA_SETTING = OA_SETTING;
const _ORDER = ORDER;
const _ORDER_V1 = ORDER_V1;
const _ACCOUNT_RECEIVE_MESSAGE = ACCOUNT_RECEIVE_MESSAGE;
const _MANAGE_AGENT = MANAGE_AGENT;
const _MEMBER = MEMBER;
const _MEMBER_V1 = MEMBER;
const _WALLET = WALLET;
const _BANK = BANK;
const _POST = POST;
const _REGISTER_POST = REGISTER_POST;
const _LEAVE = LEAVE;
const _STATISTICS = STATISTICS;
const _DASH_BOARD = DASH_BOARD;
const _CHECK_IN_OUT = CHECK_IN_OUT;
const _CHECK_IN_OUT_MANAGER = CHECK_IN_OUT_MANAGER;
const _SHOP = SHOP;
const _TEAM = TEAM;
const _TEAM_DETAIL = TEAM_DETAIL;
const _PRODUCT = PRODUCT;
const _CREATE_PRODUCT = CREATE_PRODUCT;
const _PRODUCT_DETAIL = PRODUCT_DETAIL;
const _EDIT_PRODUCT = EDIT_PRODUCT;
const _CREATE_PRODUCT_CODE = CREATE_PRODUCT_CODE;
const _ADMIN = ADMIN;
const _ADMIN_DETAIL = ADMIN_DETAIL;

export enum select_enum {
    HOME = _HOME,
    SIGNUP = _SIGNUP,
    SIGNIN = _SIGNIN,
    SIGNOUT = _SIGNOUT,
    FORGET_PASSWORD = _FORGET_PASSWORD,
    MESSAGE = _MESSAGE,
    MESSAGE1 = _MESSAGE1,
    SUPPORT_ROOM = _SUPPORT_ROOM,
    NOTE = _NOTE,
    PROFILE = _PROFILE,
    OA = _OA,
    OA_SETTING = _OA_SETTING,
    ORDER = _ORDER,
    ORDER_V1 = _ORDER_V1,
    ACCOUNT_RECEIVE_MESSAGE = _ACCOUNT_RECEIVE_MESSAGE,
    MANAGE_AGENT = _MANAGE_AGENT,
    MEMBER = _MEMBER,
    MEMBER_V1 = _MEMBER_V1,
    WALLET = _WALLET,
    ZNS = 'ZNS',
    ZNS_DETAIL = 'ZNS chi tiết',
    BANK = _BANK,
    POST = _POST,
    REGISTER_POST = _REGISTER_POST,
    LEAVE = _LEAVE,
    STATISTICS = _STATISTICS,
    DASH_BOARD = _DASH_BOARD,
    CHECK_IN_OUT = _CHECK_IN_OUT,
    CHECK_IN_OUT_MANAGER = _CHECK_IN_OUT_MANAGER,
    SHOP = _SHOP,
    TEAM = _TEAM,
    TEAM_DETAIL = _TEAM_DETAIL,
    PRODUCT = _PRODUCT,
    CREATE_PRODUCT = _CREATE_PRODUCT,
    PRODUCT_DETAIL = _PRODUCT_DETAIL,
    EDIT_PRODUCT = _EDIT_PRODUCT,
    CREATE_PRODUCT_CODE = _CREATE_PRODUCT_CODE,
    ADMIN = _ADMIN,
    ADMIN_DETAIL = _ADMIN_DETAIL,
}
export type selected_type =
    | select_enum.HOME
    | select_enum.SIGNUP
    | select_enum.SIGNIN
    | select_enum.SIGNOUT
    | select_enum.FORGET_PASSWORD
    | select_enum.MESSAGE
    | select_enum.MESSAGE1
    | select_enum.SUPPORT_ROOM
    | select_enum.NOTE
    | select_enum.PROFILE
    | select_enum.OA
    | select_enum.OA_SETTING
    | select_enum.ORDER
    | select_enum.ORDER_V1
    | select_enum.ACCOUNT_RECEIVE_MESSAGE
    | select_enum.MANAGE_AGENT
    | select_enum.MEMBER
    | select_enum.MEMBER_V1
    | select_enum.WALLET
    | select_enum.ZNS
    | select_enum.ZNS_DETAIL
    | select_enum.BANK
    | select_enum.POST
    | select_enum.REGISTER_POST
    | select_enum.LEAVE
    | select_enum.STATISTICS
    | select_enum.DASH_BOARD
    | select_enum.CHECK_IN_OUT
    | select_enum.CHECK_IN_OUT_MANAGER
    | select_enum.SHOP
    | select_enum.TEAM
    | select_enum.TEAM_DETAIL
    | select_enum.PRODUCT
    | select_enum.CREATE_PRODUCT
    | select_enum.PRODUCT_DETAIL
    | select_enum.EDIT_PRODUCT
    | select_enum.CREATE_PRODUCT_CODE
    | select_enum.ADMIN
    | select_enum.ADMIN_DETAIL;

export enum route_enum {
    HOME = '/',
    SIGNUP = '/signup',
    SIGNIN = '/signin',
    SIGNOUT = '/signout',
    FORGET_PASSWORD = '/forget_password',
    MESSAGE = '/message',
    MESSAGE1 = '/message1',
    SUPPORT_ROOM = '/support_room',
    NOTE = '/note',
    PROFILE = '/profile',
    OA = '/oa',
    OA_SETTING = '/oa_setting',
    ORDER = '/order',
    ORDER_V1 = '/order_v1',
    ACCOUNT_RECEIVE_MESSAGE = '/account_receive_message',
    MANAGE_AGENT = '/manage_agent',
    MEMBER = '/member',
    MEMBER_V1 = '/member_v1',
    WALLET = '/wallet',
    ZNS = '/zns',
    ZNS_DETAIL = '/zns_detail',
    BANK = '/bank',
    POST = '/post',
    REGISTER_POST = '/register_post',
    LEAVE = '/leave',
    DASH_BOARD = '/dash_board',
    STATISTICS = '/statistics',
    CHECK_IN_OUT = '/check_in_out',
    CHECK_IN_OUT_MANAGER = '/check_in_out_manager',
    SHOP = '/shop',
    TEAM = '/team',
    TEAM_DETAIL = '/team_detail',
    PRODUCT = '/product',
    CREATE_PRODUCT = '/create_product',
    PRODUCT_DETAIL = '/product_detail',
    EDIT_PRODUCT = '/edit_product',
    CREATE_PRODUCT_CODE = '/create_product_code',
    ADMIN = '/admin',
    ADMIN_DETAIL = '/admin_detail',
}
export type routed_type =
    | route_enum.HOME
    | route_enum.SIGNUP
    | route_enum.SIGNIN
    | route_enum.SIGNOUT
    | route_enum.FORGET_PASSWORD
    | route_enum.MESSAGE
    | route_enum.MESSAGE1
    | route_enum.SUPPORT_ROOM
    | route_enum.NOTE
    | route_enum.PROFILE
    | route_enum.OA
    | route_enum.OA_SETTING
    | route_enum.ORDER
    | route_enum.ORDER_V1
    | route_enum.ACCOUNT_RECEIVE_MESSAGE
    | route_enum.MANAGE_AGENT
    | route_enum.MEMBER
    | route_enum.MEMBER_V1
    | route_enum.WALLET
    | route_enum.ZNS
    | route_enum.ZNS_DETAIL
    | route_enum.BANK
    | route_enum.POST
    | route_enum.REGISTER_POST
    | route_enum.LEAVE
    | route_enum.DASH_BOARD
    | route_enum.STATISTICS
    | route_enum.CHECK_IN_OUT
    | route_enum.CHECK_IN_OUT_MANAGER
    | route_enum.SHOP
    | route_enum.TEAM
    | route_enum.TEAM_DETAIL
    | route_enum.PRODUCT
    | route_enum.CREATE_PRODUCT
    | route_enum.PRODUCT_DETAIL
    | route_enum.EDIT_PRODUCT
    | route_enum.CREATE_PRODUCT_CODE
    | route_enum.ADMIN
    | route_enum.ADMIN_DETAIL;
