import { memo, useEffect, useRef, useState } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { IoMdClose } from 'react-icons/io';
import { CLOSE } from '@src/const/text';
import { set__is_show_add_member_v1 } from '@src/redux/slice/Member_V1';
import { avatarnull } from '@src/utility/string';
import TextEditor from '@src/component/TextEditor';
import { My_Admin_Field, My_Admin_Status_Enum, My_Admin_Type_Enum } from '@src/data_struct/account';

const AddMemberV1 = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    const is_show: boolean = useSelector((state: RootState) => state.Member_V1_Slice.is_show_add_member_v1);

    const [my_admin, set__my_admin] = useState<My_Admin_Field | undefined>(undefined);
    const [status_text, set__status_text] = useState<string>('Gửi lời mời');
    const [type_text, set__type_text] = useState<string>('Nhân viên');
    const [lock_text, set__lock_text] = useState<string>('Chưa khóa');
    const [delete_text, set__delete_text] = useState<string>('Chưa xóa');

    useEffect(() => {
        if (!parent_element.current) return;
        const parentElement = parent_element.current;

        if (is_show) {
            parentElement.classList.add(style.display);
            const timeout2 = setTimeout(() => {
                parentElement.classList.add(style.opacity);
                clearTimeout(timeout2);
            }, 50);
        } else {
            parentElement.classList.remove(style.opacity);

            const timeout2 = setTimeout(() => {
                parentElement.classList.remove(style.display);
                clearTimeout(timeout2);
            }, 550);
        }
    }, [is_show]);

    const handle_Close = () => {
        dispatch(set__is_show_add_member_v1(false));
    };

    useEffect(() => {
        const handle_Status_Text = () => {
            if (!my_admin) return '';
            switch (my_admin.status) {
                case My_Admin_Status_Enum.INVITATION: {
                    set__status_text('Gửi lời mời');
                    break;
                }
                case My_Admin_Status_Enum.CANCEL_INVITATION: {
                    set__status_text('Hủy gửi lời mời');
                    break;
                }
                case My_Admin_Status_Enum.JOINED: {
                    set__status_text('Tham gia');
                    break;
                }
                case My_Admin_Status_Enum.REFUSE: {
                    set__status_text('Từ trối');
                    break;
                }
                case My_Admin_Status_Enum.REQUIRE_LEAVE: {
                    set__status_text('Yêu cầu rời đi');
                    break;
                }
                case My_Admin_Status_Enum.CANCEL_REQUIRE_LEAVE: {
                    set__status_text('Hủy yêu cầu rời đi');
                    break;
                }
                case My_Admin_Status_Enum.REQUIRE_RESIGNATION: {
                    set__status_text('Yêu cầu xin nghỉ');
                    break;
                }
                case My_Admin_Status_Enum.CANCEL_REQUIRE_RESIGNATION: {
                    set__status_text('Hủy yêu cầu xin nghỉ');
                    break;
                }
                case My_Admin_Status_Enum.LEAVED: {
                    set__status_text('Nghỉ');
                    break;
                }
                default: {
                    set__status_text('Không gì cả');
                    break;
                }
            }
        };
        const handle_Type_Text = () => {
            if (!my_admin) return '';
            switch (my_admin.type) {
                case My_Admin_Type_Enum.WORKER: {
                    set__type_text('Nhân viên');
                    break;
                }
                case My_Admin_Type_Enum.FREELANCE: {
                    set__type_text('CTV');
                    break;
                }
                default: {
                    set__type_text('Không gì cả');
                    break;
                }
            }
        };
        const handle_Lock_Text = () => {
            if (!my_admin) return '';
            switch (my_admin.is_lock) {
                case true: {
                    set__lock_text('Đã khóa');
                    break;
                }
                case false: {
                    set__lock_text('Chưa khóa');
                    break;
                }
                default: {
                    set__lock_text('Không gì cả');
                    break;
                }
            }
        };
        const handle_Delete_Text = () => {
            if (!my_admin) return '';
            switch (my_admin.is_delete) {
                case true: {
                    set__delete_text('Đã xóa');
                    break;
                }
                case false: {
                    set__delete_text('Chưa xóa');
                    break;
                }
                default: {
                    set__delete_text('Không gì cả');
                    break;
                }
            }
        };
        handle_Status_Text();
        handle_Type_Text();
        handle_Lock_Text();
        handle_Delete_Text();
    }, [my_admin]);

    return (
        <div className={style.parent} ref={parent_element}>
            <div className={style.main}>
                <div className={style.closeContainer}>
                    <IoMdClose onClick={() => handle_Close()} size={25} title={CLOSE} />
                </div>
                <div className={style.header}>Thêm thành viên</div>
                <div className={style.infor}>
                    <div>
                        <div>
                            <input placeholder="Đinh danh tài khoản thành viên" />
                        </div>
                    </div>
                    {my_admin ? (
                        <div>
                            <div>
                                <div>
                                    <img src={avatarnull} alt="" />
                                    <span>name</span>
                                </div>
                                <div>
                                    <div>Title</div>
                                    <div>Content</div>
                                    <div>
                                        <div>{status_text}</div>
                                        <div>{type_text}</div>
                                        <div>{lock_text}</div>
                                        <div>{delete_text}</div>
                                    </div>
                                    <div>
                                        <div>update_time</div>
                                        <div>create_time</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>Chưa có gì</div>
                    )}
                    <div>
                        <div>
                            <div>Nội dung mới</div>
                            <TextEditor />
                        </div>
                    </div>
                    <div>
                        <div>Gửi lời mời</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(AddMemberV1);
