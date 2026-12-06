import { Team_Type_Type, Team_Member_Role_Type } from '.';

export interface Get_Teams_Body_Field {
    cursor?: string;
    limit: number;
    admin_account_id: string;
}

export interface Get_Team_Members_Body_Field {
    cursor?: string;
    limit: number;
    team_id: string;
}

export interface Get_My_Team_Members_Body_Field {
    cursor?: string;
    limit: number;
    account_id: string;
}

export interface Get_Team_Leader_Body_Field {
    team_id: string;
}

export interface Create_Team_Body_Field {
    name: string;
    type: Team_Type_Type;
    admin_account_id: string;
}

export interface Add_Team_Member_Body_Field {
    team_id: string;
    account_id: string;
    admin_account_id: string;
    role: Team_Member_Role_Type;
}

export interface Lock_Team_Body_Field {
    id: string;
    is_lock: boolean;
    admin_account_id: string;
}

export interface Lock_Team_Member_Body_Field {
    id: string;
    is_lock: boolean;
    leader_account_id: string;
}

export interface Edit_Team_Body_Field {
    id: string;
    name: string;
    admin_account_id: string;
}

export interface Delete_Team_Body_Field {
    id: string;
    admin_account_id: string;
}

export interface Delete_Team_Member_Body_Field {
    id: string;
    leader_account_id: string;
}

export interface Get_Team_By_Id_Body_Field {
    id: string;
}
