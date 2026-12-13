import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import MutateDB_Admin_Cancel_Require_Leave from '../../mutateDB/Admin_Cancel_Require_Leave';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Field } from '@src/data_struct/account';
import { Admin_Cancel_Require_Leave_Body_Field } from '@src/data_struct/account/body';

class Handle_Admin_Cancel_Require_Leave {
    setup = async (
        req: Request<any, any, Admin_Cancel_Require_Leave_Body_Field>,
        res: Response,
        next: NextFunction
    ) => {
        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Admin_Cancel_Require_Leave-setup)',
        };

        const admin_cancel_require_leave_body = req.body;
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
            admin_cancel_require_leave_body.admin_account_id = id;
            res.locals.admin_cancel_require_leave_body = admin_cancel_require_leave_body;

            next();
            return;
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const admin_cancel_require_leave_body = res.locals
            .admin_cancel_require_leave_body as Admin_Cancel_Require_Leave_Body_Field;

        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Admin_Cancel_Require_Leave-main)',
        };

        const mutateDB = new MutateDB_Admin_Cancel_Require_Leave();
        mutateDB.set_Admin_Cancel_Require_Leave_Body(admin_cancel_require_leave_body);

        try {
            const result = await mutateDB.run();
            if (result) {
                my_response.message = 'Admin hủy yêu cầu tời đi thành công !';
                my_response.is_success = true;
                my_response.data = result;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Admin hủy yêu cầu tời đi KHÔNG thành công !';
                res.status(200).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Admin hủy yêu cầu tời đi KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Admin_Cancel_Require_Leave;
