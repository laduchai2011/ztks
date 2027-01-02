CREATE OR REPLACE FUNCTION signin_customer (
    p_phone VARCHAR(255),
    p_password VARCHAR(255)
)
RETURNS SETOF customer
LANGUAGE sql
AS $$
    SELECT *
    FROM customer
    WHERE phone = p_phone
      AND password = p_password;
$$;

CREATE OR REPLACE FUNCTION customer_get_me (
    p_id UUID
)
RETURNS SETOF customer
LANGUAGE sql
AS $$
    SELECT *
    FROM customer
    WHERE id = p_id;
$$;

CREATE OR REPLACE FUNCTION get_customer_v1_by_phone (
    p_phone VARCHAR(255),
    p_account_id UUID
)
RETURNS SETOF customer_v1
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT c.*
    FROM customer_v1 c
    WHERE c.phone = p_phone
      AND (
          c.member_account_id = p_account_id
          OR c.admin_account_id = p_account_id
      );
END;
$$;