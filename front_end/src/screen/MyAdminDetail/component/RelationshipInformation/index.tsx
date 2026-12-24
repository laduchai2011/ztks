import { memo } from 'react';
import style from './style.module.scss';
import { My_Admin_Field } from '@src/data_struct/account';

interface Props {
    data: My_Admin_Field;
}

const RelationshipInformation = ({ data }: Props) => {
    return (
        <div className={style.parent}>
            <div className={style.header}>Thông tin chi tiết quan hệ</div>

            <div className={style.content}>
                <div className={style.item}>
                    <span>ID quan hệ</span>
                    <strong>{data.id}</strong>
                </div>

                <div className={style.item}>
                    <span>Tiêu đề</span>
                    <strong>{data.title}</strong>
                </div>

                <div className={style.item}>
                    <span>Nội dung</span>
                    <strong>{data.content}</strong>
                </div>

                <div className={style.item}>
                    <span>Văn phòng</span>
                    <strong>{data.office}</strong>
                </div>

                <div className={style.item}>
                    <span>Loại quan hệ</span>
                    <strong>{data.type}</strong>
                </div>

                <div className={style.item}>
                    <span>Admin Account ID</span>
                    <strong>{data.admin_account_id}</strong>
                </div>

                <div className={style.item}>
                    <span>Member Account ID</span>
                    <strong>{data.member_account_id}</strong>
                </div>

                <div className={style.item}>
                    <span>Khóa</span>
                    <strong>{data.is_lock ? 'Có' : 'Không'}</strong>
                </div>

                <div className={style.item}>
                    <span>Xóa</span>
                    <strong>{data.is_delete ? 'Có' : 'Không'}</strong>
                </div>

                <div className={style.item}>
                    <span>Ngày tạo</span>
                    <strong>{new Date(data.create_time).toLocaleString('vi-VN')}</strong>
                </div>

                <div className={style.item}>
                    <span>Cập nhật</span>
                    <strong>{new Date(data.update_time).toLocaleString('vi-VN')}</strong>
                </div>
            </div>
        </div>
    );
};

export default memo(RelationshipInformation);
