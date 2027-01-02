import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { state_props } from '@src/screen/MyAdminDetail/type';
import { Account_Field, My_Admin_Status_Type } from '@src/data_struct/account';

const initialState: state_props = {
    admin_account: undefined,
    member_account: undefined,
    next_status: null,
    new_content: '',
};

const My_Admin_Detail_Slice = createSlice({
    name: 'My_Admin_Detail_Slice',
    initialState,
    reducers: {
        set__admin_account: (state, action: PayloadAction<Account_Field>) => {
            state.admin_account = action.payload;
        },
        set__member_account: (state, action: PayloadAction<Account_Field>) => {
            state.member_account = action.payload;
        },
        set__next_status: (state, action: PayloadAction<My_Admin_Status_Type | null>) => {
            state.next_status = action.payload;
        },
        set__new_content: (state, action: PayloadAction<string>) => {
            state.new_content = action.payload;
        },
    },
});

export const { set__admin_account, set__member_account, set__new_content, set__next_status } =
    My_Admin_Detail_Slice.actions;
export default My_Admin_Detail_Slice.reducer;
