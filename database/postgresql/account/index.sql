CREATE TABLE account (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
    user_name VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL UNIQUE,
    first_name VARCHAR(20) NOT NULL,
    last_name VARCHAR(20) NOT NULL,
    avatar VARCHAR(255),
    is_delete BOOLEAN NOT NULL DEFAULT FALSE,
    update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE account_information (
    added_by_id UUID,
    account_type VARCHAR(255) NOT NULL,
	account_id UUID NOT NULL UNIQUE,
	
	CONSTRAINT FK_account_information_added_by FOREIGN KEY (added_by_id) REFERENCES account(id),
	CONSTRAINT FK_account_information_account FOREIGN KEY (account_id) REFERENCES account(id),

	CONSTRAINT check_type_account CHECK (account_type IN ('admin', 'member', 'adminZtks', 'memberZtks'))
);
CREATE INDEX idx_account_information_added_by_id ON account_information(added_by_id);


CREATE TABLE my_admin (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
	title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
	is_lock BOOLEAN NOT NULL DEFAULT FALSE,
	is_delete BOOLEAN NOT NULL DEFAULT FALSE,
	office VARCHAR(255) NOT NULL,
	type VARCHAR(255) NOT NULL,
	status VARCHAR(255) NOT NULL,
	admin_account_id UUID NOT NULL,
	member_account_id UUID NOT NULL,
	update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
	
	CONSTRAINT FK_my_admin_admin FOREIGN KEY (admin_account_id) REFERENCES account(id),
	CONSTRAINT FK_my_admin_member FOREIGN KEY (member_account_id) REFERENCES account(id),
	CONSTRAINT my_admin_type CHECK (type IN (
			'worker',
			'freelancer'
		)
	),
	CONSTRAINT my_admin_status CHECK (status IN (
			'invited',
			'cancel_invited',
			'joined',
			'refused',
			'required_leave',
			'required_resignation',
			'leaved'
		)
	),
	CONSTRAINT uq_my_admin_member_admin UNIQUE (member_account_id, admin_account_id)
);
CREATE INDEX idx_my_admin_member ON my_admin(member_account_id);
CREATE INDEX idx_my_admin_admin ON my_admin(admin_account_id);

CREATE TABLE my_admin_change (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
	title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
	is_lock BOOLEAN NOT NULL,
	is_delete BOOLEAN NOT NULL,
	office VARCHAR(255) NOT NULL,
	type VARCHAR(255) NOT NULL,
	status VARCHAR(255) NOT NULL,
	admin_account_id UUID NOT NULL,
	member_account_id UUID NOT NULL,
	my_admin_id UUID NOT NULL,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
	
	CONSTRAINT FK_my_admin_change_my_admin FOREIGN KEY (my_admin_id) REFERENCES my_admin(id)
);
CREATE INDEX idx_my_admin_change_my_admin ON my_admin_change(my_admin_id);

CREATE TABLE my_admin_processed_statistics (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
	is_processed BOOLEAN NOT NULL DEFAULT FALSE,
	old_status VARCHAR(255) NOT NULL,
	new_status VARCHAR(255) NOT NULL,
	my_admin_id UUID NOT NULL,
	processed_at TIMESTAMPTZ,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_my_admin_processed_statistics_my_admin FOREIGN KEY (my_admin_id) REFERENCES my_admin(id)
);
CREATE INDEX idx_my_admin_processed_statistics_my_admin ON my_admin_processed_statistics(my_admin_id);
CREATE INDEX idx_my_admin_processed_statistics_pending ON my_admin_processed_statistics (create_time, id) WHERE is_processed = FALSE;

CREATE TABLE my_admin_statistics_admin (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
	all_members INTEGER NOT NULL DEFAULT 0,
	all_members_this_week INTEGER NOT NULL DEFAULT 0,
	all_members_this_month INTEGER NOT NULL DEFAULT 0,
	all_members_last_week INTEGER NOT NULL DEFAULT 0,
	all_members_last_month INTEGER NOT NULL DEFAULT 0,
	
	joined_members INTEGER NOT NULL DEFAULT 0,
	joined_members_this_week INTEGER NOT NULL DEFAULT 0,
	joined_members_this_month INTEGER NOT NULL DEFAULT 0,
	joined_members_last_week INTEGER NOT NULL DEFAULT 0,
	joined_members_last_month INTEGER NOT NULL DEFAULT 0,
	
	refused_members INTEGER NOT NULL DEFAULT 0,
	refused_members_this_week INTEGER NOT NULL DEFAULT 0,
	refused_members_this_month INTEGER NOT NULL DEFAULT 0,
	refused_members_last_week INTEGER NOT NULL DEFAULT 0,
	refused_members_last_month INTEGER NOT NULL DEFAULT 0,
	
	invited_members INTEGER NOT NULL DEFAULT 0,
	invited_members_this_week INTEGER NOT NULL DEFAULT 0,
	invited_members_this_month INTEGER NOT NULL DEFAULT 0,
	invited_members_last_week INTEGER NOT NULL DEFAULT 0,
	invited_members_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_leave_members INTEGER NOT NULL DEFAULT 0,
	required_leave_members_this_week INTEGER NOT NULL DEFAULT 0,
	required_leave_members_this_month INTEGER NOT NULL DEFAULT 0,
	required_leave_members_last_week INTEGER NOT NULL DEFAULT 0,
	required_leave_members_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_resignation_members INTEGER NOT NULL DEFAULT 0,
	required_resignation_members_this_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_members_this_month INTEGER NOT NULL DEFAULT 0,
	required_resignation_members_last_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_members_last_month INTEGER NOT NULL DEFAULT 0,

	leaved_members INTEGER NOT NULL DEFAULT 0,
	leaved_members_this_week INTEGER NOT NULL DEFAULT 0,
	leaved_members_this_month INTEGER NOT NULL DEFAULT 0,
	leaved_members_last_week INTEGER NOT NULL DEFAULT 0,
	leaved_members_last_month INTEGER NOT NULL DEFAULT 0,

	admin_account_id UUID NOT NULL UNIQUE,
	update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_my_admin_statistics_admin FOREIGN KEY (admin_account_id) REFERENCES account(id)
);

CREATE TABLE my_admin_statistics_member (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
	all_admins INTEGER NOT NULL DEFAULT 0,
	all_admins_this_week INTEGER NOT NULL DEFAULT 0,
	all_admins_this_month INTEGER NOT NULL DEFAULT 0,
	all_admins_last_week INTEGER NOT NULL DEFAULT 0,
	all_admins_last_month INTEGER NOT NULL DEFAULT 0,
	
	joined_admins INTEGER NOT NULL DEFAULT 0,
	joined_admins_this_week INTEGER NOT NULL DEFAULT 0,
	joined_admins_this_month INTEGER NOT NULL DEFAULT 0,
	joined_admins_last_week INTEGER NOT NULL DEFAULT 0,
	joined_admins_last_month INTEGER NOT NULL DEFAULT 0,
	
	refused_admins INTEGER NOT NULL DEFAULT 0,
	refused_admins_this_week INTEGER NOT NULL DEFAULT 0,
	refused_admins_this_month INTEGER NOT NULL DEFAULT 0,
	refused_admins_last_week INTEGER NOT NULL DEFAULT 0,
	refused_admins_last_month INTEGER NOT NULL DEFAULT 0,
	
	invited_admins INTEGER NOT NULL DEFAULT 0,
	invited_admins_this_week INTEGER NOT NULL DEFAULT 0,
	invited_admins_this_month INTEGER NOT NULL DEFAULT 0,
	invited_admins_last_week INTEGER NOT NULL DEFAULT 0,
	invited_admins_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_leave_admins INTEGER NOT NULL DEFAULT 0,
	required_leave_admins_this_week INTEGER NOT NULL DEFAULT 0,
	required_leave_admins_this_month INTEGER NOT NULL DEFAULT 0,
	required_leave_admins_last_week INTEGER NOT NULL DEFAULT 0,
	required_leave_admins_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_resignation_admins INTEGER NOT NULL DEFAULT 0,
	required_resignation_admins_this_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_admins_this_month INTEGER NOT NULL DEFAULT 0,
	required_resignation_admins_last_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_admins_last_month INTEGER NOT NULL DEFAULT 0,

	leaved_admins INTEGER NOT NULL DEFAULT 0,
	leaved_admins_this_week INTEGER NOT NULL DEFAULT 0,
	leaved_admins_this_month INTEGER NOT NULL DEFAULT 0,
	leaved_admins_last_week INTEGER NOT NULL DEFAULT 0,
	leaved_admins_last_month INTEGER NOT NULL DEFAULT 0,

	member_account_id UUID NOT NULL UNIQUE,
	update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_my_admin_statistics_account FOREIGN KEY (member_account_id) REFERENCES account(id)
);

CREATE TABLE my_admin_statistics_admin_member (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
	"all" INTEGER NOT NULL DEFAULT 0,
	all_this_week INTEGER NOT NULL DEFAULT 0,
	all_this_month INTEGER NOT NULL DEFAULT 0,
	all_last_week INTEGER NOT NULL DEFAULT 0,
	all_last_month INTEGER NOT NULL DEFAULT 0,
	
	joined INTEGER NOT NULL DEFAULT 0,
	joined_this_week INTEGER NOT NULL DEFAULT 0,
	joined_this_month INTEGER NOT NULL DEFAULT 0,
	joined_last_week INTEGER NOT NULL DEFAULT 0,
	joined_last_month INTEGER NOT NULL DEFAULT 0,
	
	refused INTEGER NOT NULL DEFAULT 0,
	refused_this_week INTEGER NOT NULL DEFAULT 0,
	refused_this_month INTEGER NOT NULL DEFAULT 0,
	refused_last_week INTEGER NOT NULL DEFAULT 0,
	refused_last_month INTEGER NOT NULL DEFAULT 0,
	
	invited INTEGER NOT NULL DEFAULT 0,
	invited_this_week INTEGER NOT NULL DEFAULT 0,
	invited_this_month INTEGER NOT NULL DEFAULT 0,
	invited_last_week INTEGER NOT NULL DEFAULT 0,
	invited_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_leave INTEGER NOT NULL DEFAULT 0,
	required_leave_this_week INTEGER NOT NULL DEFAULT 0,
	required_leave_this_month INTEGER NOT NULL DEFAULT 0,
	required_leave_last_week INTEGER NOT NULL DEFAULT 0,
	required_leave_last_month INTEGER NOT NULL DEFAULT 0,
	
	required_resignation INTEGER NOT NULL DEFAULT 0,
	required_resignation_this_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_this_month INTEGER NOT NULL DEFAULT 0,
	required_resignation_last_week INTEGER NOT NULL DEFAULT 0,
	required_resignation_last_month INTEGER NOT NULL DEFAULT 0,

	leaved INTEGER NOT NULL DEFAULT 0,
	leaved_this_week INTEGER NOT NULL DEFAULT 0,
	leaved_this_month INTEGER NOT NULL DEFAULT 0,
	leaved_last_week INTEGER NOT NULL DEFAULT 0,
	leaved_last_month INTEGER NOT NULL DEFAULT 0,

	admin_account_id UUID NOT NULL,
	member_account_id UUID NOT NULL,
	update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_my_admin_statistics_admin_member_admin FOREIGN KEY (admin_account_id) REFERENCES account(id),
	CONSTRAINT FK_my_admin_statistics_admin_member_member FOREIGN KEY (member_account_id) REFERENCES account(id),

	CONSTRAINT ux_my_admin_statistics_admin_member_admin_member UNIQUE (admin_account_id, member_account_id)
);


CREATE TABLE account_receive_message (
    account_id_receive_message UUID,
	zalo_oa_id UUID NOT NULL,,
	account_id UUID NOT NULL,

	CONSTRAINT FK_account_receiveMessage_accountId_receive_message FOREIGN KEY (account_id_receive_message) REFERENCES account(id),
	CONSTRAINT UQ_account_receive_message_account_id_zalo_oa_id UNIQUE (account_id, zalo_oa_id),
	CONSTRAINT FK_account_receive_message_account FOREIGN KEY (account_id) REFERENCES account(id)
);
CREATE INDEX idx_account_receive_message_account_id_receive_message ON account_receive_message(account_id_receive_message);

CREATE TABLE recommend (
    my_code VARCHAR(255) NOT NULL UNIQUE,
	your_code VARCHAR(255),
	account_id UUID NOT NULL UNIQUE,

	CONSTRAINT FK_recommend_account FOREIGN KEY (account_id) REFERENCES account(id)
);
CREATE UNIQUE INDEX ux_recommend_your_code ON recommend(your_code) WHERE your_code IS NOT NULL;

CREATE TABLE team (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL,
	is_lock BOOLEAN NOT NULL DEFAULT FALSE,
    is_delete BOOLEAN NOT NULL DEFAULT FALSE,
	account_id UUID NOT NULL,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT fk_team_account_id FOREIGN KEY (account_id) REFERENCES account(id),
    CONSTRAINT type_team
        CHECK (type IN ('sales', 'store'))
);
CREATE INDEX idx_team_account_id ON team(account_id);


CREATE TABLE team_member (
    id UUID PRIMARY KEY DEFAULT uuidv7(),
    team_id UUID NOT NULL,
    account_id UUID NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'member',
	is_lock BOOLEAN NOT NULL DEFAULT FALSE,
	is_delete BOOLEAN NOT NULL DEFAULT FALSE,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_team_member_team FOREIGN KEY (team_id) REFERENCES team(id) ON DELETE CASCADE,
    CONSTRAINT fk_team_member_account FOREIGN KEY (account_id) REFERENCES account(id) ON DELETE CASCADE,
    CONSTRAINT team_member_role CHECK (role IN ('leader', 'member')),
    CONSTRAINT ux_team_member UNIQUE (team_id, account_id)
);
CREATE INDEX idx_team_member_team_id ON team_member(team_id);
CREATE INDEX idx_team_member_account_id ON team_member(account_id);
CREATE UNIQUE INDEX ux_team_member_one_leader ON team_member (team_id) WHERE role = 'leader' AND is_delete = FALSE;