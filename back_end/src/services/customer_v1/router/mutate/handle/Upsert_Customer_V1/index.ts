import { Request, Response, NextFunction } from 'express';
import MutateDB_Upsert_Customer_V1 from '../../mutateDB/Upsert_Customer_V1';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';
import { Upsert_Customer_V1_Body_Field } from '@src/data_struct/customer_v1/body';
import { My_Response_Field } from '@src/data_struct/response';
import { verify_Refresh_Token } from '@src/token';
import { getRefreshToken } from '@src/device/getDevice';

class Handle_Upsert_Customer_V1 {
    setup = async (req: Request<any, any, Upsert_Customer_V1_Body_Field>, res: Response, next: NextFunction) => {
        const my_response: My_Response_Field<Customer_V1_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Upsert_Customer_V1-setup)',
        };

        const upsert_customer_body = req.body;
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
            upsert_customer_body.member_account_id = id;

            res.locals.upsert_customer_body = upsert_customer_body;
            next();
            return;
        } else {
            my_response.message = 'Vui lòng đăng nhập lại !';
            res.status(500).json(my_response);
            return;
        }
    };

    main = async (_: Request, res: Response) => {
        const upsert_customer_body = res.locals.upsert_customer_body as Upsert_Customer_V1_Body_Field;

        const my_response: My_Response_Field<Customer_V1_Field> = {
            is_success: false,
            message: 'Handle_Upsert_Customer_V1-main-begin',
        };

        const mutateDB = new MutateDB_Upsert_Customer_V1();

        try {
            mutateDB.set_Upsert_Customer_V1_Body(upsert_customer_body);
            const result = await mutateDB.run();
            if (result) {
                my_response.message = 'Đăng ký thành công !';
                my_response.is_success = true;
                my_response.data = result;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Đăng ký KHÔNG thành công !';
                res.status(200).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Đăng ký thất bại !';
            my_response.err = error;
            res.status(200).json(my_response);
            return;
        }
    };
}

export default Handle_Upsert_Customer_V1;
