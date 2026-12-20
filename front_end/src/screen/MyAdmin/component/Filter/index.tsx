import { memo, useEffect } from 'react';
import style from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import { global_set__data__toast_message } from '@src/redux/slice/Global';
import { CiSearch } from 'react-icons/ci';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { IoAddOutline } from 'react-icons/io5';
import { set__is_show_add_member_v1 } from '@src/redux/slice/Member_V1';
import { My_Admin_Field, My_Admin_Status_Enum, My_Admin_Type_Enum } from '@src/data_struct/account';

const Filter = () => {
    const dispatch = useDispatch<AppDispatch>();
    const selected_option = '';
    const handle_Selected = () => {};

    // const handle_Open_Add_Member = () => {
    //     dispatch(set__is_show_add_member_v1(true));
    // };

    return (
        <div className={style.parent}>
            <div className={style.filter1}>
                <div className={style.search_container}>
                    <div className={style.search}>
                        <CiSearch size={25} />
                        <input placeholder="Tìm theo số điện thoại" />
                    </div>
                </div>
                <div className={style.status}>
                    <label htmlFor="filter_select">Trạng thái</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={handle_Selected} value={selected_option}>
                            <option value={''}>Tất cả</option>
                            <option value={My_Admin_Status_Enum.INVITED}>Gửi lời mời</option>
                            <option value={My_Admin_Status_Enum.CANCEL_INVITED}>Hủy yêu cầu rời đi</option>
                            <option value={My_Admin_Status_Enum.JOINED}>Đã tham gia</option>
                            <option value={My_Admin_Status_Enum.REFUSED}>Đã từ trối</option>
                            <option value={My_Admin_Status_Enum.REQUIRED_LEAVE}>Yêu cầu rời đi</option>
                            <option value={My_Admin_Status_Enum.REQUIRED_RESIGNATION}>Xin nghỉ</option>
                            <option value={My_Admin_Status_Enum.LEAVED}>Đã rời đi</option>
                        </select>
                    </div>
                </div>
                <div className={style.lock}>
                    <label htmlFor="filter_select">Khóa</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={handle_Selected} value={selected_option}>
                            <option value={''}>Tất cả</option>
                            <option value={''}>Đã khóa</option>
                            <option value={''}>Đang mở</option>
                        </select>
                    </div>
                </div>
                <div className={style.type}>
                    <label htmlFor="filter_select">Loại</label>
                    <div className={style.select_box}>
                        <select id="filter_select" onChange={handle_Selected} value={selected_option}>
                            <option value={''}>Tất cả</option>
                            <option value={My_Admin_Type_Enum.WORKER}>Nhân viên</option>
                            <option value={My_Admin_Type_Enum.FREELANCER}>Cộng tác viên</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className={style.filter2}>
                {/* <div onClick={() => handle_Open_Add_Member()}>
                    <IoAddOutline size={25} color="white" />
                    <div>Thêm thành viên</div>
                </div> */}
            </div>
        </div>
    );
};

export default memo(Filter);
