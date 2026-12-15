import { memo, useEffect, useRef, useState } from 'react';
import style from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@src/redux';
import { global_set__data__toast_message, global_set__is_loading } from '@src/redux/slice/Global';
import { messageType_enum } from '@src/component/ToastMessage/type';
import { IoMdClose } from 'react-icons/io';
import { CLOSE } from '@src/const/text';
import { set__is_show_add_member_v1 } from '@src/redux/slice/Member_V1';
import { avatarnull } from '@src/utility/string';
import TextEditor from '@src/component/TextEditor';
import { Account_Field } from '@src/data_struct/account';
import { My_Admin_Field, My_Admin_Type_Enum, My_Admin_Status_Enum } from '@src/data_struct/account';
import {
    useLazy_get_My_Member_V1_By_Member_Account_Id_Query,
    useLazy_get_Account_With_Id_Query,
    use_admin_Create_Invitaion_Mutation,
    use_admin_Cancel_Invitaion_Mutation,
} from '@src/redux/query/account_RTK';
import { handleSrcImage, formatDate } from '@src/utility/string';
import { handle_Status_Text, handle_Type_Text, handle_Lock_Text, handle_Delete_Text } from './handle';

const AddMemberV1 = () => {
    const dispatch = useDispatch<AppDispatch>();
    const parent_element = useRef<HTMLDivElement | null>(null);

    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);
    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);
    const is_show: boolean = useSelector((state: RootState) => state.Member_V1_Slice.is_show_add_member_v1);

    const [my_admin, set__my_admin] = useState<My_Admin_Field | undefined>(undefined);
    const [status_text, set__status_text] = useState<string>('Gửi lời mời');
    const [type_text, set__type_text] = useState<string>('Nhân viên');
    const [lock_text, set__lock_text] = useState<string>('Chưa khóa');
    const [delete_text, set__delete_text] = useState<string>('Chưa xóa');
    const [btn_text, set__btn_text] = useState<string>('Gửi lời mời');
    const [content, set__content] = useState<string>('');

    const [member_account_id, set__member_account_id] = useState<string>('');
    const [member_account, set__member_account] = useState<Account_Field | null>(null);

    const [get_My_Member_V1_By_Member_Account_Id] = useLazy_get_My_Member_V1_By_Member_Account_Id_Query();
    const [get_Account_With_Id] = useLazy_get_Account_With_Id_Query();
    const [admin_Create_Invitaion] = use_admin_Create_Invitaion_Mutation();
    const [admin_Cancel_Invitaion] = use_admin_Cancel_Invitaion_Mutation();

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

    useEffect(() => {
        if (!my_admin) return;
        set__status_text(handle_Status_Text(my_admin).status_text);
        set__btn_text(handle_Status_Text(my_admin).btn_text);
        set__type_text(handle_Type_Text(my_admin));
        set__lock_text(handle_Lock_Text(my_admin));
        set__delete_text(handle_Delete_Text(my_admin));
    }, [my_admin]);

    useEffect(() => {
        if (!account) return;
        if (!is_admin) return;
        if (member_account_id.length === 0) return;
        console.log('lay member', member_account_id);

        const timeout = setTimeout(() => {
            get_My_Member_V1_By_Member_Account_Id({
                admin_account_id: account.id,
                member_account_id: member_account_id.trim(),
            })
                .then((res) => {
                    const res_data = res.data;
                    if (res_data?.is_success && res_data.data) {
                        set__my_admin(res_data.data);
                    }
                })
                .catch((err) => console.error(err));
        }, 1000);

        return () => {
            clearTimeout(timeout);
        };
    }, [get_My_Member_V1_By_Member_Account_Id, account, is_admin, member_account_id]);

    useEffect(() => {
        if (member_account_id.length === 0) return;
        get_Account_With_Id({ id: member_account_id })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__member_account(res_data.data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, [member_account_id, get_Account_With_Id]);

    const handle_Member_Account_Id = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        set__member_account_id(value);
    };

    const handle_Close = () => {
        dispatch(set__is_show_add_member_v1(false));
    };

    const handle_Content = (value: string) => {
        set__content(value);
    };

    const handle_Btn = () => {
        if (!my_admin) {
            handle_Send_Invitaion();
            return;
        }
        switch (my_admin.status) {
            case My_Admin_Status_Enum.INVITATION: {
                handle_Cancel_Invitaion();
                break;
            }
            case My_Admin_Status_Enum.CANCEL_INVITATION: {
                handle_Send_Invitaion();
                break;
            }
            case My_Admin_Status_Enum.JOINED: {
                break;
            }
            case My_Admin_Status_Enum.REFUSE: {
                break;
            }
            case My_Admin_Status_Enum.REQUIRE_LEAVE: {
                break;
            }
            case My_Admin_Status_Enum.REQUIRE_RESIGNATION: {
                break;
            }
            case My_Admin_Status_Enum.LEAVED: {
                handle_Send_Invitaion();
                break;
            }
            default: {
                break;
            }
        }
    };

    const handle_Send_Invitaion = () => {
        if (!account) return;

        if (!is_admin) {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Bạn không phải admin !',
                })
            );
            return;
        }

        if (member_account_id.trim().length === 0) {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Vui lòng nhập id !',
                })
            );
            return;
        }

        if (!member_account) return;

        dispatch(global_set__is_loading(true));
        admin_Create_Invitaion({
            title: `Mời bạn ${member_account.first_name} ${member_account.last_name} vào công ty`,
            content: content,
            office: 'Nhân viên',
            type: My_Admin_Type_Enum.WORKER,
            admin_account_id: account.id,
            member_account_id: member_account_id,
        })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__my_admin(res_data.data);
                    dispatch(
                        global_set__data__toast_message({
                            type: messageType_enum.SUCCESS,
                            message: 'Thêm thành công !',
                        })
                    );
                } else {
                    dispatch(
                        global_set__data__toast_message({
                            type: messageType_enum.ERROR,
                            message: 'Thêm thất bại !',
                        })
                    );
                }
            })
            .catch((err) => {
                console.error(err);
                dispatch(
                    global_set__data__toast_message({
                        type: messageType_enum.ERROR,
                        message: 'Thêm thất bại !',
                    })
                );
            })
            .finally(() => dispatch(global_set__is_loading(false)));
    };

    const handle_Cancel_Invitaion = () => {
        if (!account) return;

        if (!is_admin) {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Bạn không phải admin !',
                })
            );
            return;
        }

        if (!my_admin) {
            dispatch(
                global_set__data__toast_message({
                    type: messageType_enum.WARN,
                    message: 'Chưa có thành viên hợp lệ !',
                })
            );
            return;
        }

        if (!member_account) return;

        dispatch(global_set__is_loading(true));
        admin_Cancel_Invitaion({
            my_admin_id: my_admin.id,
            admin_account_id: account.id,
            title: `Hủy lời mời bạn ${member_account.first_name} ${member_account.last_name} vào công ty`,
            content: content,
        })
            .then((res) => {
                const res_data = res.data;
                if (res_data?.is_success && res_data.data) {
                    set__my_admin(res_data.data);
                    dispatch(
                        global_set__data__toast_message({
                            type: messageType_enum.SUCCESS,
                            message: 'Hủy lời mời thành công !',
                        })
                    );
                } else {
                    dispatch(
                        global_set__data__toast_message({
                            type: messageType_enum.ERROR,
                            message: 'Hủy lời mời thất bại !',
                        })
                    );
                }
            })
            .catch((err) => {
                console.error(err);
                dispatch(
                    global_set__data__toast_message({
                        type: messageType_enum.ERROR,
                        message: 'Hủy lời mời thất bại !',
                    })
                );
            })
            .finally(() => dispatch(global_set__is_loading(false)));
    };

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
                            <input
                                value={member_account_id}
                                onChange={(e) => handle_Member_Account_Id(e)}
                                placeholder="Định danh tài khoản thành viên"
                            />
                        </div>
                    </div>
                    {my_admin ? (
                        <div>
                            <div>
                                <div>
                                    <img
                                        src={
                                            member_account?.avatar ? handleSrcImage(member_account?.avatar) : avatarnull
                                        }
                                        alt=""
                                    />
                                    <span>{member_account?.first_name + ' ' + member_account?.last_name}</span>
                                </div>
                                <div>
                                    <div>{my_admin.title}</div>
                                    <div>{<div dangerouslySetInnerHTML={{ __html: my_admin.content }} />}</div>
                                    <div>
                                        <div>{status_text}</div>
                                        <div>{type_text}</div>
                                        <div>{lock_text}</div>
                                        <div>{delete_text}</div>
                                    </div>
                                    <div>
                                        <div>{formatDate(my_admin.update_time)}</div>
                                        <div>{formatDate(my_admin.create_time)}</div>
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
                            <TextEditor onChange={(value) => handle_Content(value)} />
                        </div>
                    </div>
                    <div>
                        <div onClick={() => handle_Btn()}>{btn_text}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(AddMemberV1);
