export interface Shop_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    is_lock: boolean;
    is_delete: boolean;
    account_id: string;
    create_time: string;
}

export interface Cursor_Shop_Field {
    items: Shop_Field[];
    next_cursor: string | null;
}

export interface Depot_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    is_lock: boolean;
    is_delete: boolean;
    shop_id: string;
    create_time: string;
}

export interface Cursor_Depot_Field {
    items: Depot_Field[];
    next_cursor: string | null;
}

export interface Store_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    is_lock: boolean;
    is_delete: boolean;
    depot_id: string;
    create_time: string;
}

export interface Cursor_Store_Field {
    items: Store_Field[];
    next_cursor: string | null;
}

export interface Shop_Pay_Field {
    id: string;
    name: string;
    description: string;
    content: string;
    address: string;
    phone: string;
    is_delete: boolean;
    account_id: string;
    create_time: string;
}

export interface Team_Shop_Field {
    id: string;
    is_lock: boolean;
    is_delete: boolean;
    shop_id: string;
    team_id: string;
    create_time: string;
}

export interface Cursor_Team_Shop_Field {
    items: Team_Shop_Field[];
    next_cursor: string | null;
}

export interface Team_Shop_Depot_Field {
    id: string;
    is_lock: boolean;
    is_delete: boolean;
    depot_id: string;
    team_shop_id: string;
    create_time: string;
}

export interface Cursor_Team_Shop_Depot_Field {
    items: Team_Shop_Depot_Field[];
    next_cursor: string | null;
}

export interface Team_Shop_Depot_Store_Field {
    id: string;
    is_lock: boolean;
    is_delete: boolean;
    store_id: string;
    team_shop_depot_id: string;
    create_time: string;
}

export interface Cursor_Team_Shop_Depot_Store_Field {
    items: Team_Shop_Depot_Store_Field[];
    next_cursor: string | null;
}

export interface Store_Hit_Field {
    total: {
        value: number;
        relation: string;
    };
    max_score: number;
    hits: {
        _index: string;
        _id: string;
        _score: number;
        _source: {
            depot_id: string;
            search_content: string;
        };
    }[];
}
