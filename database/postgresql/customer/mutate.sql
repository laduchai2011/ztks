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
    p_address VARCHAR(255)
)
RETURNS SETOF customer_v1
LANGUAGE plpgsql
AS $$
DECLARE
    v_customer customer_v1%ROWTYPE;
BEGIN
    INSERT INTO customer_v1 AS c (
        name,
        phone,
        address
    )
    VALUES (
        p_name,
        p_phone,
        p_address
    )
    ON CONFLICT (phone)
    DO UPDATE SET
        name = EXCLUDED.name,
        address = EXCLUDED.address,
        update_time = CURRENT_TIMESTAMP
    RETURNING c.*
    INTO v_customer;

    -- Nếu khách hàng đã tồn tại thì lưu thông tin cũ.
    IF v_customer.create_time < v_customer.update_time THEN
        INSERT INTO customer_v1_change (
            name,
            address,
            customer_v1_id
        )
        VALUES (
            -- Cần lấy dữ liệu cũ trước khi UPDATE.
            p_name,
            p_address,
            v_customer.id
        );
    END IF;

    RETURN NEXT v_customer;
END;
$$;