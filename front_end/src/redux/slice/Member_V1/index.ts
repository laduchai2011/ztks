import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { state_props } from '@src/screen/Member_V1/type';

const initialState: state_props = {
    searched_member_v1_ids: [],
    filter: { is_delete: false },
    is_show_add_member_v1: false,
    is_statistics_admin_member: false,
};

const Member_V1_Slice = createSlice({
    name: 'Member_V1_Slice',
    initialState,
    reducers: {
        set__searched_member_v1_ids: (state, action: PayloadAction<string[]>) => {
            state.searched_member_v1_ids = action.payload;
        },
        set__filter: (state, action: PayloadAction<{ is_delete: boolean }>) => {
            state.filter = action.payload;
        },
        set__is_show_add_member_v1: (state, action: PayloadAction<boolean>) => {
            state.is_show_add_member_v1 = action.payload;
        },
        set__is_statistics_admin_member: (state, action: PayloadAction<boolean>) => {
            state.is_statistics_admin_member = action.payload;
        },
    },
});

export const { set__searched_member_v1_ids, set__filter, set__is_show_add_member_v1, set__is_statistics_admin_member } =
    Member_V1_Slice.actions;
export default Member_V1_Slice.reducer;
