import { Request, Response } from 'express';
import { My_Response_Field } from '@src/data_struct/response';
import { Cursor_My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Members_V1_Body_Field } from '@src/data_struct/account/body';
import QueryDB_Get_My_Members_V1 from '../../queryDB/Get_My_Members_V1';

class Handle_Get_My_Members_V1 {
    main = async (req: Request<any, any, Get_My_Members_V1_Body_Field>, res: Response) => {
        const get_my_members_v1_body = req.body;

        const my_response: My_Response_Field<Cursor_My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Members_V1-main)',
        };

        const queryDB = new QueryDB_Get_My_Members_V1();
        queryDB.set_Get_My_Members_V1_Body(get_my_members_v1_body);

        try {
            const result = await queryDB.run();
            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy những thành viên thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy những thành viên KHÔNG thành công !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy những thành viên KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_My_Members_V1;
