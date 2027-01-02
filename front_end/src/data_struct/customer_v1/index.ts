export interface Customer_V1_Field {
    id: string;
    name: string;
    phone: string;
    address: string;
    member_account_id: string;
    admin_account_id: string;
    update_time: string;
    create_time: string;
}

export interface Customer_V1_Change_Field {
    id: string;
    name: string;
    address: string;
    customer_v1_id: string;
    create_time: string;
}
