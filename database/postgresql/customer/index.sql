CREATE TABLE customer (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
    phone VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customer_v1 (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
   	name VARCHAR(255) NOT NULL,
	phone VARCHAR(255) NOT NULL UNIQUE,
	address VARCHAR(255) NOT NULL,
	member_account_id UUID,
	admin_account_id UUID NOT NULL,
	update_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_customer_v1_member FOREIGN KEY (member_account_id) REFERENCES account(id),
	CONSTRAINT FK_customer_v1_admin FOREIGN KEY (admin_account_id) REFERENCES account(id)
);

CREATE TABLE customer_v1_change (
	id UUID PRIMARY KEY DEFAULT uuidv7(),
   	name VARCHAR(255) NOT NULL,
	address VARCHAR(255) NOT NULL,
	customer_v1_id UUID NOT NULL,
    create_time TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

	CONSTRAINT FK_customer_v1_change_customer_v1 FOREIGN KEY (customer_v1_id) REFERENCES customer_v1(id)
);
CREATE INDEX idx_customer_v1_change_customer_v1_id ON customer_v1_change(customer_v1_id);