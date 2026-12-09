CREATE OR REPLACE FUNCTION create_customer (
    p_phone VARCHAR(255),
    p_password VARCHAR(255)
)
RETURNS SETOF customer
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO customer (
        phone,
        password,
        create_time
    )
    VALUES (
        p_phone,
        p_password,
        CURRENT_TIMESTAMP
    );

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Đăng ký tài khoản không thành công.';
    END IF;

    RETURN QUERY
    SELECT *
    FROM customer
    WHERE phone = p_phone;
END;
$$;

CREATE OR REPLACE FUNCTION customer_forget_password (
    p_phone VARCHAR(255),
    p_password VARCHAR(255)
)
RETURNS SETOF customer
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE customer
    SET password = p_password
    WHERE phone = p_phone;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cập nhật mật khẩu không thành công.'
            USING ERRCODE = 'P0001';
    END IF;

    RETURN QUERY
    SELECT *
    FROM customer
    WHERE phone = p_phone;
END;
$$;


CREATE OR REPLACE FUNCTION upsert_customer_v1 (
    p_name VARCHAR(255),
    p_phone VARCHAR(255),
    p_address VARCHAR(255),
    p_member_account_id UUID,
    p_admin_account_id UUID
)
RETURNS SETOF customer_v1
LANGUAGE plpgsql
AS $$
DECLARE
    v_customer customer_v1%ROWTYPE;
    v_old_customer customer_v1%ROWTYPE;
BEGIN
    -- Khóa theo số điện thoại để tránh concurrent upsert.
    PERFORM pg_advisory_xact_lock(
        hashtextextended(p_phone, 0)
    );

    -- Tìm khách hàng hiện tại.
    SELECT *
    INTO v_old_customer
    FROM customer_v1
    WHERE phone = p_phone
    FOR UPDATE;

    IF FOUND THEN
        -- Lưu thông tin cũ.
        INSERT INTO customer_v1_change (
            name,
            address,
            customer_v1_id
        )
        VALUES (
            v_old_customer.name,
            v_old_customer.address,
            v_old_customer.id
        );

        -- Cập nhật khách hàng.
        UPDATE customer_v1
        SET
            name = p_name,
            address = p_address,
            member_account_id = p_member_account_id,
            admin_account_id = p_admin_account_id,
            update_time = CURRENT_TIMESTAMP
        WHERE id = v_old_customer.id
        RETURNING *
        INTO v_customer;
    ELSE
        -- Tạo khách hàng mới.
        INSERT INTO customer_v1 (
            name,
            phone,
            address,
            member_account_id,
            admin_account_id
        )
        VALUES (
            p_name,
            p_phone,
            p_address,
            p_member_account_id,
            p_admin_account_id
        )
        RETURNING *
        INTO v_customer;
    END IF;

    RETURN NEXT v_customer;
END;
$$;