import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import MutateDB_Member_Join from '../../mutateDB/Member_Join';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Field } from '@src/data_struct/account';
import { Member_Join_Body_Field } from '@src/data_struct/account/body';

class Handle_Member_Join {
    setup = async (req: Request<any, any, Member_Join_Body_Field>, res: Response, next: NextFunction) => {
        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Member_Join-setup)',
        };

        const member_join_body = req.body;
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
            member_join_body.member_account_id = id;
            res.locals.member_join_body = member_join_body;

            next();
            return;
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const member_join_body = res.locals.member_join_body as Member_Join_Body_Field;

        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Member_Join-main)',
        };

        const mutateDB = new MutateDB_Member_Join();
        mutateDB.set_Member_Join_Body(member_join_body);

        try {
            const result = await mutateDB.run();
            if (result) {
                my_response.message = 'Member đồng ý tham gia thành công !';
                my_response.is_success = true;
                my_response.data = result;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Member đồng ý tham gia KHÔNG thành công !';
                res.status(200).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Member đồng ý tham gia KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Member_Join;
