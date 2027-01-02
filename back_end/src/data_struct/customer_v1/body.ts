export interface Upsert_Customer_V1_Body_Field {
    name: string;
    phone: string;
    address: string;
    member_account_id: string;
    admin_account_id: string;
}

export interface Get_Customer_V1_By_Phone_Body_Field {
    phone: string;
    account_id: string;
}
