import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { state_props } from '@src/screen/MyAdmin/type';
import { Get_My_Admin_Body_Field, My_Admin_Search_Body_Field } from '@src/data_struct/account/body';

const initialState: state_props = {
    searched_my_admin_ids: [],
    filter: { is_delete: false },

    is_statistics_admin_member: false,
    get_my_admin_body: {
        admin_account_id: null,
        member_account_id: null,
        is_lock: null,
        type: null,
        status: null,
        limit: 20,
        cursor: null,
    },
    my_admin_search_body: {
        from: 0,
        size: 20,
        admin_account_id: undefined,
        member_account_id: undefined,
        search_content: undefined,
        is_delete: false,
        is_lock_enabled: undefined,
        is_lock: undefined,
        type: null,
        office: null,
        status: null,
    },
};

const My_Admin_Slice = createSlice({
    name: 'My_Admin_Slice',
    initialState,
    reducers: {
        set__searched_my_admin_ids: (state, action: PayloadAction<string[]>) => {
            state.searched_my_admin_ids = action.payload;
        },
        set__filter: (state, action: PayloadAction<{ is_delete: boolean }>) => {
            state.filter = action.payload;
        },

        set__is_statistics_admin_member: (state, action: PayloadAction<boolean>) => {
            state.is_statistics_admin_member = action.payload;
        },
        set__get_my_admin_body: (state, action: PayloadAction<Get_My_Admin_Body_Field>) => {
            state.get_my_admin_body = action.payload;
        },
        set__my_admin_search_body: (state, action: PayloadAction<My_Admin_Search_Body_Field>) => {
            state.my_admin_search_body = action.payload;
        },
    },
});

export const {
    set__searched_my_admin_ids,
    set__filter,
    set__is_statistics_admin_member,
    set__get_my_admin_body,
    set__my_admin_search_body,
} = My_Admin_Slice.actions;
export default My_Admin_Slice.reducer;
