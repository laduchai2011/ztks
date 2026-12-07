import { Request, Response } from 'express';
import { My_Response_Field } from '@src/data_struct/response';
import { Get_Store_Ids_By_Team_Id_Body_Field } from '@src/data_struct/shop/body';
import QueryDB_Get_Store_Ids_By_Team_Id from '../../queryDB/Get_Store_Ids_By_Team_Id';

class Handle_Get_Store_Ids_By_Team_Id {
    main = async (req: Request<any, any, Get_Store_Ids_By_Team_Id_Body_Field>, res: Response) => {
        const get_store_ids_by_team_id_body = req.body;

        const my_response: My_Response_Field<string[]> = {
            is_success: false,
            message: 'Bắt đầu (Handle_Get_Store_Ids_By_Team_Id-main)',
        };

        const queryDB = new QueryDB_Get_Store_Ids_By_Team_Id();
        queryDB.set_Get_Store_Ids_By_Team_Id_Body(get_store_ids_by_team_id_body);

        try {
            const result = await queryDB.run();
            if (result) {
                my_response.data = result;
                my_response.message = 'Lấy store_ids theo team_id thành công !';
                my_response.is_success = true;
                res.status(200).json(my_response);
                return;
            } else {
                my_response.message = 'Lấy store_ids theo team_id KHÔNG thành công !';
                res.status(204).json(my_response);
                return;
            }
        } catch (error) {
            my_response.message = 'Lấy store_ids theo team_id KHÔNG thành công !!';
            my_response.err = error;
            res.status(500).json(my_response);
            return;
        }
    };
}

export default Handle_Get_Store_Ids_By_Team_Id;
