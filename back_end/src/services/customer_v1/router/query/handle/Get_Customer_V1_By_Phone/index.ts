import { Request, Response } from 'express';
import { My_Response_Field } from '@src/data_struct/response';
import { Customer_V1_Field } from '@src/data_struct/customer_v1';
import { Get_Customer_V1_By_Phone_Body_Field } from '@src/data_struct/customer_v1/body';
import QueryDB_Get_Customer_V1_By_Phone from '../../queryDB/Get_Customer_V1_By_Phone';
import { verify_Refresh_Token } from '@src/token';

class Handle_Get_Customer_V1_By_Phone {
    main = async (req: Request<any, any, Get_Customer_V1_By_Phone_Body_Field>, res: Response) => {
        const get_customer_v1_by_phone_Body = req.body;

        const my_response: My_Response_Field<Customer_V1_Field> = {
            is_success: false,
            message: 'Bắt đầu Handle_Get_Customer_V1_By_Phone-main !',
        };

        const queryDB = new QueryDB_Get_Customer_V1_By_Phone();
        queryDB.set_Get_Customer_V1_By_Phone_Body(get_customer_v1_by_phone_Body);

        try {
            const result = await queryDB.run();
            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy thông tin khách hàng thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy thông tin khách hàng KHÔNG thành công 1 !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy thông tin khách hàng KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_Customer_V1_By_Phone;
