import { Request, Response } from 'express';
import { My_Response_Field } from '@src/data_struct/response';
import { My_Admin_Field } from '@src/data_struct/account';
import { Get_My_Admin_By_Id_Body_Field } from '@src/data_struct/account/body';
import QueryDB_Get_My_Admin_By_Id from '../../queryDB/Get_My_Admin_By_Id';

class Handle_Get_My_Admin_By_Id {
    main = async (req: Request<any, any, Get_My_Admin_By_Id_Body_Field>, res: Response) => {
        const get_my_admin_by_id_body = req.body;

        const my_response: My_Response_Field<My_Admin_Field> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_My_Admin_By_Id-main)',
        };

        const queryDB = new QueryDB_Get_My_Admin_By_Id();
        queryDB.set_Get_My_Admin_By_Id_Body(get_my_admin_by_id_body);

        try {
            const result = await queryDB.run();
            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy my_admin thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy my_admin KHÔNG thành công !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy my_admin KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_My_Admin_By_Id;
