import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import MutateDB_Member_Agree_Require_Leave from '../../mutateDB/Member_Agree_Require_Leave';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Field } from '@src/data_struct/account';
import { Member_Agree_Require_Leave_Body_Field } from '@src/data_struct/account/body';

class Handle_Member_Agree_Require_Leave {
    setup = async (
        req: Request<any, any, Member_Agree_Require_Leave_Body_Field>,
        res: Response,
        next: NextFunction
    ) => {
        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Member_Agree_Require_Leave-setup)',
        };

        const member_agree_require_leave_body = req.body;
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
            member_agree_require_leave_body.member_account_id = id;
            res.locals.member_agree_require_leave_body = member_agree_require_leave_body;

            next();
            return;
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const member_agree_require_leave_body = res.locals
            .member_agree_require_leave_body as Member_Agree_Require_Leave_Body_Field;

        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Member_Agree_Require_Leave-main)',
        };

        const mutateDB = new MutateDB_Member_Agree_Require_Leave();
        mutateDB.set_Member_Agree_Require_Leave_Body(member_agree_require_leave_body);

        try {
            const result = await mutateDB.run();
            if (result) {
                my_response.message = 'Member đồng ý yêu cầu rời đi thành công !';
                my_response.is_success = true;
                my_response.data = result;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Member đồng ý yêu cầu rời đi KHÔNG thành công !';
                res.status(200).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Member đồng ý yêu cầu rời đi KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Member_Agree_Require_Leave;
