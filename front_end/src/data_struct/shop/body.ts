export interface Create_Shop_Body_Field {
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    account_id: string;
}

export interface Create_Depot_Body_Field {
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    shop_id: string;
    account_id: string;
}

export interface Create_Store_Body_Field {
    name: string;
    description: string;
    content: string;
    depot_id: string;
    account_id: string;
}

export interface Get_Shop_By_Id_Body_Field {
    id: string;
}

export interface Get_Depot_By_Id_Body_Field {
    id: string;
}

export interface Get_Store_By_Id_Body_Field {
    id: string;
}

export interface Get_My_Shops_Body_Field {
    cursor?: string;
    limit: number;
    account_id: string;
}

export interface Get_My_Depots_Body_Field {
    cursor?: string;
    limit: number;
    shop_id: string;
}

export interface Get_My_Stores_Body_Field {
    cursor?: string;
    limit: number;
    depot_id: string;
}

export interface Edit_Shop_Body_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    account_id: string;
}

export interface Edit_Depot_Body_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    account_id: string;
}

export interface Edit_Store_Body_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    account_id: string;
}

export interface Delete_Shop_Body_Field {
    id: string;
    account_id: string;
}

export interface Delete_Depot_Body_Field {
    id: string;
    account_id: string;
}

export interface Delete_Store_Body_Field {
    id: string;
    account_id: string;
}

export interface Get_Latest_Shop_Pay_With_Shop_Id_Body_Field {
    shop_id: string;
    account_id: string;
}

export interface Add_Team_Shop_Body_Field {
    shop_id: string;
    team_id: string;
    admin_account_id: string;
}

export interface Lock_Team_Shop_Body_Field {
    id: string;
    is_lock: boolean;
    admin_account_id: string;
}

export interface Add_Team_Shop_Depot_Body_Field {
    team_shop_id: string;
    depot_id: string;
    admin_account_id: string;
}

export interface Lock_Team_Shop_Depot_Body_Field {
    id: string;
    is_lock: boolean;
    admin_account_id: string;
}

export interface Add_Team_Shop_Depot_Store_Body_Field {
    team_shop_depot_id: string;
    store_id: string;
    admin_account_id: string;
}

export interface Lock_Team_Shop_Depot_Store_Body_Field {
    id: string;
    is_lock: boolean;
    admin_account_id: string;
}

export interface Get_Team_Shops_Body_Field {
    cursor?: string;
    limit: number;
    team_id: string;
}

export interface Get_Team_Shop_Depots_Body_Field {
    cursor?: string;
    limit: number;
    team_shop_id: string;
}

export interface Get_Team_Shop_Depot_Stores_Body_Field {
    cursor?: string;
    limit: number;
    team_shop_depot_id: string;
}

export interface Store_Search_Body_Field {
    from: number;
    size: number;
    search_content: string;
    depot_id: string;
}

export interface Get_Store_Ids_By_Team_Id_Body_Field {
    team_id: string;
}
