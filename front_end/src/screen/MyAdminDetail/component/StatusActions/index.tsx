import { FC, memo, useEffect, useState } from 'react';
import style from './style.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@src/redux';
import {
    Account_Field,
    My_Admin_Field,
    My_Admin_Status_Type,
    My_Admin_Status_Enum,
    // My_Admin_Type_Enum,
} from '@src/data_struct/account';
import {
    use_admin_Create_Invitaion_Mutation,
    use_admin_Cancel_Invitaion_Mutation,
    use_member_Join_Mutation,
    use_member_Refuse_Mutation,
    use_member_Require_Resignation_Mutation,
    use_member_Cancel_Require_Resignation_Mutation,
    use_member_Agree_Require_Leave_Mutation,
    use_admin_Require_Leave_Mutation,
    use_admin_Cancel_Require_Leave_Mutation,
    use_admin_Agree_Require_Resignation_Mutation,
} from '@src/redux/query/account_RTK';
import { set__next_status } from '@src/redux/slice/My_Admin_Detail';

// const statusOptions: { value: My_Admin_Status_Type; label: string }[] = [
//     { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
//     { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Hủy lời mời' },
//     { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
//     { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
//     { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Yêu cầu rời đi' },
//     { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Xin nghỉ việc' },
//     { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
// ];

const StatusActions: FC<{ my_admin: My_Admin_Field }> = ({ my_admin }) => {
    const dispatch = useDispatch<AppDispatch>();

    const account: Account_Field | undefined = useSelector((state: RootState) => state.App_Slice.account);
    const is_admin: boolean = useSelector((state: RootState) => state.Global_Slice.is_admin);

    const new_content: string = useSelector((state: RootState) => state.My_Admin_Detail_Slice.new_content);
    const admin_account: Account_Field | undefined = useSelector(
        (state: RootState) => state.My_Admin_Detail_Slice.admin_account
    );
    const member_account: Account_Field | undefined = useSelector(
        (state: RootState) => state.My_Admin_Detail_Slice.member_account
    );

    const [selected, set__selected] = useState<My_Admin_Status_Type>(my_admin.status);
    const [is_submitting, set__is_submitting] = useState(false);

    const [admin_Create_Invitaion] = use_admin_Create_Invitaion_Mutation();
    const [admin_Cancel_Invitaion] = use_admin_Cancel_Invitaion_Mutation();
    const [member_Join] = use_member_Join_Mutation();
    const [member_Refuse] = use_member_Refuse_Mutation();
    const [member_Require_Resignation] = use_member_Require_Resignation_Mutation();
    const [member_Cancel_Require_Resignation] = use_member_Cancel_Require_Resignation_Mutation();
    const [member_Agree_Require_Leave] = use_member_Agree_Require_Leave_Mutation();
    const [admin_Require_Leave] = use_admin_Require_Leave_Mutation();
    const [admin_Cancel_Require_Leave] = use_admin_Cancel_Require_Leave_Mutation();
    const [admin_Agree_Require_Resignation] = use_admin_Agree_Require_Resignation_Mutation();

    const status = my_admin.status;

    useEffect(() => {
        if (selected === status) {
            dispatch(set__next_status(null));
        } else {
            dispatch(set__next_status(selected));
        }
    }, [dispatch, selected, status]);

    const handle_Submit = async () => {
        if (!account) return;
        if (!admin_account) return;
        if (!member_account) return;

        if (selected === status || is_submitting) return;

        const confirmed = window.confirm('Bạn có chắc chắn muốn thay đổi trạng thái quan hệ?');

        if (!confirmed) return;

        set__is_submitting(true);

        const admin_name = admin_account.first_name + ' ' + admin_account.last_name;
        const member_name = member_account.first_name + ' ' + member_account.last_name;

        try {
            const common = {
                my_admin_id: my_admin.id,
                title: '',
                content: new_content,
            };

            if (is_admin) {
                switch (status) {
                    case My_Admin_Status_Enum.INVITED: {
                        if (selected === My_Admin_Status_Enum.CANCEL_INVITED) {
                            await admin_Cancel_Invitaion({
                                ...common,
                                title: `${admin_name} hủy lời mời ${member_name}`,
                                admin_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.CANCEL_INVITED:
                    case My_Admin_Status_Enum.REFUSED:
                    case My_Admin_Status_Enum.LEAVED: {
                        if (selected === My_Admin_Status_Enum.INVITED) {
                            await admin_Create_Invitaion({
                                title: `${admin_name} gửi lời mời ${member_name}`,
                                content: new_content,
                                office: my_admin.office,
                                type: my_admin.type,
                                admin_account_id: my_admin.admin_account_id,
                                member_account_id: my_admin.member_account_id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.JOINED: {
                        if (selected === My_Admin_Status_Enum.REQUIRED_LEAVE) {
                            await admin_Require_Leave({
                                ...common,
                                title: `${admin_name} yêu cầu ${member_name} rời đi`,
                                admin_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.REQUIRED_LEAVE: {
                        if (selected === My_Admin_Status_Enum.JOINED) {
                            await admin_Cancel_Require_Leave({
                                ...common,
                                title: `${admin_name} hủy yêu cầu ${member_name} rời đi`,
                                admin_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.REQUIRED_RESIGNATION: {
                        if (selected === My_Admin_Status_Enum.LEAVED) {
                            await admin_Agree_Require_Resignation({
                                ...common,
                                title: `${admin_name} đồng ý yêu cầu xin nghỉ của ${member_name}`,
                                admin_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }
                }
            } else {
                switch (status) {
                    case My_Admin_Status_Enum.INVITED: {
                        if (selected === My_Admin_Status_Enum.JOINED) {
                            await member_Join({
                                ...common,
                                title: `${member_name} đồng ý lời mời của ${admin_name}`,
                                member_account_id: account.id,
                            }).unwrap();
                        } else if (selected === My_Admin_Status_Enum.REFUSED) {
                            await member_Refuse({
                                ...common,
                                title: `${member_name} từ chối lời mời của ${admin_name}`,
                                member_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.JOINED: {
                        if (selected === My_Admin_Status_Enum.REQUIRED_RESIGNATION) {
                            await member_Require_Resignation({
                                ...common,
                                title: `${member_name} xin nghỉ với ${admin_name}`,
                                member_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.REQUIRED_LEAVE: {
                        if (selected === My_Admin_Status_Enum.LEAVED) {
                            await member_Agree_Require_Leave({
                                ...common,
                                title: `${member_name} đồng ý rời đi với ${admin_name}`,
                                member_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }

                    case My_Admin_Status_Enum.REQUIRED_RESIGNATION: {
                        if (selected === My_Admin_Status_Enum.JOINED) {
                            await member_Cancel_Require_Resignation({
                                ...common,
                                title: `${member_name} hủy xin nghỉ với ${admin_name}`,
                                member_account_id: account.id,
                            }).unwrap();
                        }
                        break;
                    }
                }
            }

            // Chờ dữ liệu mới từ API cập nhật lại trạng thái.
            set__selected(status);
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        } catch (error) {
            console.error('Update My Admin Status Error:', error);
            window.alert('Không thể cập nhật trạng thái. Vui lòng thử lại!');
        } finally {
            set__is_submitting(false);
        }
    };

    const handle_Status = () => {
        switch (status) {
            case My_Admin_Status_Enum.INVITED: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
                        { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Hủy lời mời' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
                        { value: My_Admin_Status_Enum.JOINED, label: 'Tham gia' },
                        { value: My_Admin_Status_Enum.REFUSED, label: 'Từ chối' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.CANCEL_INVITED: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Đã hủy lời mời' },
                        { value: My_Admin_Status_Enum.INVITED, label: 'Mời lại' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Đã hủy lời mời' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.JOINED: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
                        { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Yêu cầu rời đi' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
                        { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Xin nghỉ việc' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.REFUSED: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
                        { value: My_Admin_Status_Enum.INVITED, label: 'Mời lại' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.REQUIRED_LEAVE: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Admin yêu cầu rời đi' },
                        { value: My_Admin_Status_Enum.JOINED, label: 'Hủy yêu cầu rời đi' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Admin yêu cầu rời đi' },
                        { value: My_Admin_Status_Enum.LEAVED, label: 'Đồng ý rời đi' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.REQUIRED_RESIGNATION: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Thành viên xin nghỉ' },

                        { value: My_Admin_Status_Enum.LEAVED, label: 'Đồng ý' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Thành viên xin nghỉ' },
                        { value: My_Admin_Status_Enum.JOINED, label: 'Hủy yêu cầu xin nghỉ' },
                    ];

                    return status_options;
                }
            }
            case My_Admin_Status_Enum.LEAVED: {
                if (is_admin) {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
                        { value: My_Admin_Status_Enum.INVITED, label: 'Mời lại' },
                    ];

                    return status_options;
                } else {
                    const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                        { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
                    ];

                    return status_options;
                }
            }
            default: {
                const status_options: { value: My_Admin_Status_Type; label: string }[] = [
                    { value: My_Admin_Status_Enum.INVITED, label: 'Đã mời' },
                    { value: My_Admin_Status_Enum.CANCEL_INVITED, label: 'Hủy lời mời' },
                    { value: My_Admin_Status_Enum.JOINED, label: 'Đã tham gia' },
                    { value: My_Admin_Status_Enum.REFUSED, label: 'Đã từ chối' },
                    { value: My_Admin_Status_Enum.REQUIRED_LEAVE, label: 'Yêu cầu rời đi' },
                    { value: My_Admin_Status_Enum.REQUIRED_RESIGNATION, label: 'Xin nghỉ việc' },
                    { value: My_Admin_Status_Enum.LEAVED, label: 'Đã rời đi' },
                ];

                return status_options;
            }
        }
    };

    return (
        <div className={style.parent}>
            <div className={style.title}>Thay đổi trạng thái quan hệ</div>

            <div className={style.actions}>
                <select
                    value={selected}
                    onChange={(e) => set__selected(e.target.value as My_Admin_Status_Type)}
                    // onFocus={() => set__is_open(true)}
                    // onBlur={() => set__is_open(false)}
                >
                    {handle_Status().map((item) => (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>

                <button disabled={selected === status} onClick={handle_Submit}>
                    Cập nhật trạng thái
                </button>
            </div>
        </div>
    );
};

export default memo(StatusActions);
