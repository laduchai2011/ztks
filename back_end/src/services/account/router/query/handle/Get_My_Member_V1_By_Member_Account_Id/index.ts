import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Member_V1_By_Member_Account_Id_Body_Field } from '@src/data_struct/account/body';
import QueryDB_Get_My_Member_V1_By_Member_Account_Id from '../../queryDB/Get_My_Member_V1_By_Member_Account_Id';

class Handle_Get_My_Member_V1_By_Member_Account_Id {
    setup = async (
        req: Request<any, any, Get_My_Member_V1_By_Member_Account_Id_Body_Field>,
        res: Response,
        next: NextFunction
    ) => {
        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Member_V1_By_Member_Account_Id-setup)',
        };

        const get_my_member_v1_by_member_account_id_body = req.body;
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
            get_my_member_v1_by_member_account_id_body.admin_account_id = id;
            res.locals.get_my_member_v1_by_member_account_id_body = get_my_member_v1_by_member_account_id_body;

            next();
            return;
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const get_my_member_v1_by_member_account_id_body = res.locals
            .get_my_member_v1_by_member_account_id_body as Get_My_Member_V1_By_Member_Account_Id_Body_Field;

        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Member_V1_By_Member_Account_Id-main)',
        };

        const queryDB = new QueryDB_Get_My_Member_V1_By_Member_Account_Id();
        queryDB.set_Get_My_Member_V1_By_Member_Account_Id_Body(get_my_member_v1_by_member_account_id_body);

        try {
            const result = await queryDB.run();
            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy thành viên thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy thành viên KHÔNG thành công !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy thành viên KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_My_Member_V1_By_Member_Account_Id;
