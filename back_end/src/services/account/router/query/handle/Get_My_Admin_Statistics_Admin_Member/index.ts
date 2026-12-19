import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Statistics_Admin_Member } from '@src/data_struct/account';
import { Get_My_Admin_Statistics_Admin_Member_Body_Field } from '@src/data_struct/account/body';
import QueryDB_Get_My_Admin_Statistics_Admin_Member from '../../queryDB/Get_My_Admin_Statistics_Admin_Member';

class Handle_Get_My_Admin_Statistics_Admin_Member {
    setup = async (
        req: Request<any, any, Get_My_Admin_Statistics_Admin_Member_Body_Field>,
        res: Response,
        next: NextFunction
    ) => {
        const my_response: My_Response_Field<My_Admin_Statistics_Admin_Member> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Admin_Statistics_Admin_Member-setup)',
        };

        const get_my_admin_statistics_admin_member_body = req.body;
        const refreshToken = getRefreshToken(req);

        if (typeof refreshToken === 'string') {
            const verify_refreshToken = verify_Refresh_Token(refreshToken);

            if (verify_refreshToken === 'invalid') {
                my_response.message = 'Refresh-Token không hợp lệ, hãy đăng nhập lại !';
                res.status(500).json(my_response);
                return;
            }

            if (verify_refreshToken === 'expired') {
                my_response.message = 'Refresh-Token hết hạn, hãy đăng nhập lại !';
                res.status(500).json(my_response);
                return;
            }

            const { id } = verify_refreshToken;

            get_my_admin_statistics_admin_member_body.admin_account_id = id;
            if (
                get_my_admin_statistics_admin_member_body.admin_account_id === id ||
                get_my_admin_statistics_admin_member_body.member_account_id === id
            ) {
                res.locals.get_my_admin_statistics_admin_member_body = get_my_admin_statistics_admin_member_body;

                next();
                return;
            }
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const get_my_admin_statistics_admin_member_body = res.locals
            .get_my_admin_statistics_admin_member_body as Get_My_Admin_Statistics_Admin_Member_Body_Field;

        const my_response: My_Response_Field<My_Admin_Statistics_Admin_Member> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Admin_Statistics_Admin_Member-main)',
        };

        const queryDB = new QueryDB_Get_My_Admin_Statistics_Admin_Member();

        queryDB.set_Get_My_Admin_Statistics_Admin_Member_Body(get_my_admin_statistics_admin_member_body);

        try {
            const result = await queryDB.run();

            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy thống kê Admin Member thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy thống kê Admin Member KHÔNG thành công !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy thống kê Admin Member KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_My_Admin_Statistics_Admin_Member;
