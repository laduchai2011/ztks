import { Request, Response, NextFunction } from 'express';
import { verify_Refresh_Token } from '@src/token';
import { getRefreshToken } from '@src/device/getDevice';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Hit_Field } from '@src/data_struct/account';
import { My_Admin_Search_Body_Field } from '@src/data_struct/account/body';
import { QueryElastic_My_Admin_Search } from '../../queryElastic/My_Admin_Search';

class Handle_My_Admin_Search {
    setup = async (req: Request<any, any, My_Admin_Search_Body_Field>, res: Response, next: NextFunction) => {
        const my_response: My_Response_Field<My_Admin_Hit_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_My_Admin_Search-setup)',
        };

        const my_admin_search_body = req.body;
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
            if (my_admin_search_body.admin_account_id === id || my_admin_search_body.member_account_id === id) {
                next();
                return;
            }
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (req: Request<any, any, My_Admin_Search_Body_Field>, res: Response) => {
        const my_admin_search_body = req.body;

        const my_response: My_Response_Field<My_Admin_Hit_Field> = {
            is_success: false,
            message: 'Bắt đầu Handle_My_Admin_Search-main !',
        };

        if (my_admin_search_body.search_content?.trim().length === 0) {
            return;
        }

        const result = await QueryElastic_My_Admin_Search(my_admin_search_body);

        try {
            if (result) {
                my_response.data = result.hits as My_Admin_Hit_Field;
                my_response.message = 'Tìm kiếm thông tin thành viên hoặc admin thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Tìm kiếm thông tin thành viên hoặc admin KHÔNG thành công !';
                res.status(200).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Tìm kiếm thông tin thành viên hoặc admin KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_My_Admin_Search;
