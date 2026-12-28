import { FC, memo } from 'react';
import style from './style.module.scss';
import { My_Admin_Field } from '@src/data_struct/account';

const RelationshipInformation: FC<{ my_admin: My_Admin_Field }> = ({ my_admin }) => {
    return (
        <div className={style.parent}>
            <div className={style.header}>Thông tin chi tiết quan hệ</div>

            <div className={style.content}>
                <div className={style.item}>
                    <span>ID quan hệ</span>
                    <strong>{my_admin.id}</strong>
                </div>

                <div className={style.item}>
                    <span>Tiêu đề</span>
                    <strong>{my_admin.title}</strong>
                </div>

                <div className={`${style.item} ${style.content_item}`}>
                    <span>Nội dung</span>
                    <div
                        className={style.rich_content}
                        dangerouslySetInnerHTML={{
                            __html: my_admin.content || '<p>Chưa có nội dung.</p>',
                        }}
                    />
                </div>

                <div className={style.item}>
                    <span>Văn phòng</span>
                    <strong>{my_admin.office}</strong>
                </div>

                <div className={style.item}>
                    <span>Loại quan hệ</span>
                    <strong>{my_admin.type}</strong>
                </div>

                <div className={style.item}>
                    <span>Admin Account ID</span>
                    <strong>{my_admin.admin_account_id}</strong>
                </div>

                <div className={style.item}>
                    <span>Member Account ID</span>
                    <strong>{my_admin.member_account_id}</strong>
                </div>

                <div className={style.item}>
                    <span>Khóa</span>
                    <strong>{my_admin.is_lock ? 'Có' : 'Không'}</strong>
                </div>

                <div className={style.item}>
                    <span>Xóa</span>
                    <strong>{my_admin.is_delete ? 'Có' : 'Không'}</strong>
                </div>

                <div className={style.item}>
                    <span>Ngày tạo</span>
                    <strong>{new Date(my_admin.create_time).toLocaleString('vi-VN')}</strong>
                </div>

                <div className={style.item}>
                    <span>Cập nhật</span>
                    <strong>{new Date(my_admin.update_time).toLocaleString('vi-VN')}</strong>
                </div>
            </div>
        </div>
    );
};

export default memo(RelationshipInformation);
