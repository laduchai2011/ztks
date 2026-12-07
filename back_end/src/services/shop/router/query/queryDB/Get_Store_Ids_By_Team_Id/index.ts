import { pool } from '@src/connect/postgresql';
import { Get_Store_Ids_By_Team_Id_Body_Field } from '@src/data_struct/shop/body';

class QueryDB_Get_Store_Ids_By_Team_Id {
    private _get_store_ids_by_team_id_body: Get_Store_Ids_By_Team_Id_Body_Field | undefined;

    set_Get_Store_Ids_By_Team_Id_Body(get_store_ids_by_team_id_body: Get_Store_Ids_By_Team_Id_Body_Field): void {
        this._get_store_ids_by_team_id_body = get_store_ids_by_team_id_body;
    }

    async run(): Promise<string[] | void> {
        if (this._get_store_ids_by_team_id_body !== undefined) {
            try {
                const result = await pool.query<{ get_store_ids_by_team_id: string[] }>(
                    'SELECT * FROM get_store_ids_by_team_id($1::UUID)',
                    [this._get_store_ids_by_team_id_body.team_id]
                );

                if (result.rows.length > 0) {
                    return result.rows[0].get_store_ids_by_team_id;
                }
            } catch (error) {
                console.error(error);
                throw new Error('Error executing query in QueryDB_Get_Store_Ids_By_Team_Id');
            }
        }
    }
}

export default QueryDB_Get_Store_Ids_By_Team_Id;
