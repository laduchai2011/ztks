-- DROP FUNCTION IF EXISTS signup(
--     VARCHAR,
--     VARCHAR,
--     VARCHAR,
--     VARCHAR,
--     VARCHAR
-- );
CREATE OR REPLACE FUNCTION signup (
    p_user_name   VARCHAR(100),
    p_password   VARCHAR(100),
    p_phone      VARCHAR(15),
    p_first_name VARCHAR(20),
    p_last_name  VARCHAR(20)
)
RETURNS TABLE (
    id UUID,
    user_name VARCHAR(100),
    password VARCHAR(100),
    phone VARCHAR(15),
    first_name VARCHAR(20),
    last_name VARCHAR(20),
    avatar VARCHAR(255),
    is_delete BOOLEAN,
    update_time TIMESTAMPTZ,
    create_time TIMESTAMPTZ
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_new_account_id UUID;
    v_agent_code VARCHAR(255);
    v_password2 VARCHAR(255);
BEGIN

    -- 1. Tạo account
    INSERT INTO account (
        user_name,
        password,
        phone,
        first_name,
        last_name,
        avatar,
        update_time,
        create_time
    )
    VALUES (
        p_user_name,
        p_password,
        p_phone,
        p_first_name,
        p_last_name,
        NULL,
        NOW(),
        NOW()
    )
    RETURNING account.id INTO v_new_account_id;

    -- 2. Tạo mã giới thiệu
    INSERT INTO recommend (
        my_code,
        your_code,
        account_id
    )
    VALUES (
        LEFT(REPLACE(gen_random_uuid()::TEXT, '-', ''), 10),
        NULL,
        v_new_account_id
    );

    -- 3. Tạo wallet type 1
    INSERT INTO wallet (
        amount,
        type,
        account_id,
        update_time,
        create_time
    )
    VALUES (
        0,
        '1',
        v_new_account_id,
        NOW(),
        NOW()
    );

    -- 4. Tạo wallet type 2
    INSERT INTO wallet (
        amount,
        type,
        account_id,
        update_time,
        create_time
    )
    VALUES (
        0,
        '2',
        v_new_account_id,
        NOW(),
        NOW()
    );

    -- 5. Tạo callAgent
    v_agent_code := gen_random_uuid()::TEXT;
    v_password2 := gen_random_uuid()::TEXT;

    IF EXISTS (
        SELECT 1
        FROM call_agent
        WHERE account_id = v_new_account_id
    ) THEN
        RAISE EXCEPTION 'Đã tồn tại callAgent cho tài khoản này.'
            USING ERRCODE = 'P0001';
    END IF;

    INSERT INTO call_agent (
        agent_code,
        password,
        account_id
    )
    VALUES (
        v_agent_code,
        v_password2,
        v_new_account_id
    );

    -- 6. Trả account vừa tạo
    RETURN QUERY
    SELECT
        a.id,
        a.user_name,
        a.password,
        a.phone,
        a.first_name,
        a.last_name,
        a.avatar,
        a.is_delete,
        a.update_time,
        a.create_time
    FROM account a
    WHERE a.id = v_new_account_id;

END;
$$;

CREATE OR REPLACE FUNCTION edit_infor_account (
    p_id UUID,
    p_first_name VARCHAR(20),
    p_last_name VARCHAR(20),
    p_avatar VARCHAR(255) DEFAULT NULL
)
RETURNS account
LANGUAGE plpgsql
AS $$
DECLARE
    result account;
BEGIN
    UPDATE account
    SET
        first_name = p_first_name,
        last_name = p_last_name,
        avatar = COALESCE(p_avatar, avatar)
    WHERE id = p_id
    RETURNING * INTO result;

    RETURN result;
END;
$$;

CREATE OR REPLACE FUNCTION forget_password (
    p_user_name VARCHAR(100),
    p_password VARCHAR(100),
    p_phone VARCHAR(15)
)
RETURNS SETOF account
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    UPDATE account
    SET password = p_password
    WHERE status = 'normal'
      AND user_name = p_user_name
      AND phone = p_phone
    RETURNING *;
END;
$$;

CREATE OR REPLACE FUNCTION create_account_information (
    p_account_type VARCHAR(255),
    p_account_id UUID,
	p_added_by_id UUID DEFAULT NULL
)
RETURNS SETOF account_information
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO account_information (
        added_by_id,
        account_type,
        account_id
    )
    VALUES (
        p_added_by_id,
        p_account_type,
        p_account_id
    );

    RETURN QUERY
    SELECT *
    FROM account_information
    WHERE account_id = p_account_id;
END;
$$;

CREATE OR REPLACE FUNCTION add_member_v1 (
    p_added_by_id UUID,
    p_account_id UUID
)
RETURNS SETOF account_information
LANGUAGE plpgsql
AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_added_by_id
          AND account_type = 'admin'
    ) THEN
        RAISE EXCEPTION 'Không phải tài khoản admin.'
            USING ERRCODE = 'P0001';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_account_id
          AND account_type = 'admin'
    ) THEN
        RAISE EXCEPTION 'Thành viên thêm vào không được là 1 tài khoản admin.'
            USING ERRCODE = 'P0002';
    END IF;

    INSERT INTO statistics_member_in_one_month (
        sales,
        order_amount,
        flag,
        of_month,
        zalo_oa_id,
        account_id,
        create_time
    )
    SELECT
        0,
        0,
        'new',
        date_trunc('month', CURRENT_DATE)::date,
        z.id,
        p_account_id,
        CURRENT_TIMESTAMP
    FROM zalo_oa z
    WHERE z.account_id = p_added_by_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Tạo statistics_member_in_one_month không thành công.'
            USING ERRCODE = 'P0003';
    END IF;

    UPDATE account_information
    SET added_by_id = p_added_by_id
    WHERE account_id = p_account_id
      AND added_by_id IS NULL;

    IF NOT FOUND THEN
        IF NOT EXISTS (
            SELECT 1
            FROM account_information
            WHERE account_id = p_account_id
        ) THEN
            INSERT INTO account_information (
                added_by_id,
                account_type,
                account_id
            )
            VALUES (
                p_added_by_id,
                'member',
                p_account_id
            );
        END IF;
    END IF;

    RETURN QUERY
    SELECT *
    FROM account_information
    WHERE account_id = p_account_id;
END;
$$;

-- DROP FUNCTION leave_all_account_receive_message(UUID)
CREATE OR REPLACE FUNCTION leave_all_account_receive_message(
    p_account_id UUID
)
RETURNS TABLE (
    success BOOLEAN
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE account_receive_message
    SET account_id_receive_message = NULL
    WHERE account_id_receive_message = p_account_id;

    -- Kiểm tra sau khi update
    IF NOT EXISTS (
        SELECT 1
        FROM account_receive_message
        WHERE account_id_receive_message = p_account_id
    ) THEN
        RETURN QUERY
        SELECT TRUE;

        RETURN;
    END IF;

    RETURN QUERY
    SELECT FALSE;
END;
$$;

CREATE OR REPLACE FUNCTION leave_admin (
    p_account_id UUID
)
RETURNS TABLE (
    success BOOLEAN
)
LANGUAGE plpgsql
AS $$
BEGIN

    -- 1. Không cho admin rời
    IF EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_account_id
          AND account_type = 'admin'
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5001',
            MESSAGE = 'Tài khoản admin không thể thực hiện việc này.';
    END IF;

    -- 2. Kiểm tra quyền nhận tin nhắn
    IF EXISTS (
        SELECT 1
        FROM account_receive_message
        WHERE account_id_receive_message = p_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5002',
            MESSAGE = 'Bạn không thể rời đi khi vẫn tồn tại trong 1 quyền nhận tin nhắn.';
    END IF;

    -- 3. Kiểm tra chatSession
    IF EXISTS (
        SELECT 1
        FROM chat_session
        WHERE selected_account_id = p_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5003',
            MESSAGE = 'Bạn không thể rời đi khi vẫn tồn tại trong 1 quyền nhận tin nhắn, chatSession cũng có quyền nhận tin nên bạn phải ra khỏi đó trước.';
    END IF;

    -- 4. Kiểm tra chatRoom
    IF EXISTS (
        SELECT 1
        FROM chat_room
        WHERE account_id = p_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5004',
            MESSAGE = 'Bạn không thể rời đi khi vẫn tồn tại phòng hội thoại.';
    END IF;

    -- 5. Cập nhật statistics
    UPDATE statistics_member_in_one_month
    SET flag = 'old'
    WHERE account_id = p_account_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5005',
            MESSAGE = 'Cập nhật statisticsMemberInOneMonth không thành công.';
    END IF;

    -- 6. Xóa người thêm account
    UPDATE account_information
    SET added_by_id = NULL
    WHERE account_id = p_account_id;

    -- 7. Kiểm tra kết quả
    IF NOT EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_account_id
          AND added_by_id IS NOT NULL
    ) THEN
        RETURN QUERY
        SELECT TRUE;

        RETURN;
    END IF;

    RETURN QUERY
    SELECT FALSE;

END;
$$;

CREATE OR REPLACE FUNCTION create_reply_account (
    p_authorized_account_id VARCHAR(255),
    p_chat_room_id UUID,
    p_account_id UUID
)
RETURNS SETOF account
LANGUAGE plpgsql
AS $$
BEGIN

    -- 1. Kiểm tra 2 account có cùng người quản lý
    IF NOT EXISTS (
        SELECT 1
        FROM account_information ai1
        INNER JOIN account_information ai2
            ON ai1.added_by_id = ai2.added_by_id
        WHERE ai1.account_id = p_account_id
          AND ai2.account_id = p_authorized_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5001',
            MESSAGE = 'Không chung người quản lý.';
    END IF;

    -- 2. Kiểm tra chatRoom có tồn tại và thuộc account
    IF NOT EXISTS (
        SELECT 1
        FROM chat_room
        WHERE id = p_chat_room_id
          AND account_id = p_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5002',
            MESSAGE = 'ChatRoom không tồn tại hoặc đã bị khóa.';
    END IF;

    -- 3. Kiểm tra role đã tồn tại chưa
    IF EXISTS (
        SELECT 1
        FROM chat_room_role
        WHERE chat_room_id = p_chat_room_id
          AND authorized_account_id = p_authorized_account_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5003',
            MESSAGE = 'Role này đã tồn tại trong chatRoom.';
    END IF;

    -- 4. Tạo chatRoomRole
    INSERT INTO chat_room_role (
        authorized_account_id,
        is_read,
        is_send,
        status,
        chat_room_id,
        account_id,
        update_time,
        create_time
    )
    VALUES (
        p_authorized_account_id,
        TRUE,
        FALSE,
        'normal',
        p_chat_room_id,
        p_account_id,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    );

    -- 5. Trả về account vừa được authorize
    RETURN QUERY
    SELECT a.*
    FROM account a
    WHERE a.status = 'normal'
      AND a.id = p_authorized_account_id;

END;
$$;

CREATE OR REPLACE FUNCTION create_account_receive_message (
    p_zalo_oa_id UUID,
    p_account_id UUID,
	p_account_id_receive_message UUID DEFAULT NULL
)
RETURNS SETOF account_receive_message
LANGUAGE plpgsql
AS $$
DECLARE
    v_added_by_id UUID;
BEGIN

    -- 1. Lấy người quản lý của account
    SELECT added_by_id
    INTO v_added_by_id
    FROM account_information
    WHERE account_id = p_account_id;

    -- 2. Phải là thành viên mới được thực hiện
    IF v_added_by_id IS NULL THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5001',
            MESSAGE = 'Account này không có quyền thực hiện thao tác.';
    END IF;


    -- 3. Kiểm tra account có quyền trên Zalo OA này không
    IF NOT EXISTS (
        SELECT 1
        FROM zalo_oa
        WHERE id = p_zalo_oa_id
          AND account_id = v_added_by_id
    ) THEN
        RAISE EXCEPTION USING
            ERRCODE = 'P5002',
            MESSAGE = 'Bạn không có quyền trên zaloOa này.';
    END IF;

    -- 4. Thêm accountReceiveMessage
    INSERT INTO account_receive_message (
        account_id_receive_message,
        zalo_oa_id,
        account_id
    )
    VALUES (
        p_account_id_receive_message,
        p_zalo_oa_id,
        p_account_id
    );

    -- 5. Trả về các record của account + Zalo OA
    RETURN QUERY
    SELECT *
    FROM account_receive_message
    WHERE account_id = p_account_id
      AND zalo_oa_id = p_zalo_oa_id;

END;
$$;

CREATE OR REPLACE FUNCTION update_account_receive_message (
    p_zalo_oa_id UUID,
    p_account_id UUID,
	p_account_id_receive_message UUID DEFAULT NULL
)
RETURNS SETOF account_receive_message
LANGUAGE plpgsql
AS $$
DECLARE
    v_added_by_id UUID;
BEGIN
    -- Phải là thành viên mới thực hiện được
    SELECT added_by_id
    INTO v_added_by_id
    FROM account_information
    WHERE account_id = p_account_id;

    IF v_added_by_id IS NULL THEN
        RAISE EXCEPTION 'Account này không có quyền thực hiện thao tác.'
            USING ERRCODE = 'P0001';
    END IF;

    -- Đảm bảo thực hiện đúng OA mà bạn có quyền
    IF NOT EXISTS (
        SELECT 1
        FROM zalo_oa
        WHERE id = p_zalo_oa_id
          AND account_id = v_added_by_id
    ) THEN
        RAISE EXCEPTION 'Bạn không có quyền trên zaloOa này.'
            USING ERRCODE = 'P0002';
    END IF;

    -- Cập nhật
    UPDATE account_receive_message
    SET account_id_receive_message = p_account_id_receive_message
    WHERE account_id = p_account_id
      AND zalo_oa_id = p_zalo_oa_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cập nhật accountReceiveMessage không thành công.'
            USING ERRCODE = 'P0003';
    END IF;

    -- Trả về record vừa cập nhật
    RETURN QUERY
    SELECT *
    FROM account_receive_message
    WHERE account_id = p_account_id
      AND zalo_oa_id = p_zalo_oa_id;
END;
$$;

CREATE OR REPLACE FUNCTION add_your_recommend(
    p_your_code VARCHAR(255),
    p_account_id UUID
)
RETURNS SETOF recommend
LANGUAGE plpgsql
AS $$
DECLARE
    v_your_account_id UUID;
    v_my_wallet_id UUID;
    v_your_wallet_id UUID;
BEGIN
    -- Kiểm tra mã giới thiệu có tồn tại
    IF NOT EXISTS (
        SELECT 1
        FROM recommend
        WHERE my_code = p_your_code
    ) THEN
        RAISE EXCEPTION 'Mã này không tồn tại.'
            USING ERRCODE = 'P0001';
    END IF;

    -- Cập nhật mã người giới thiệu
    UPDATE recommend
    SET your_code = p_your_code
    WHERE account_id = p_account_id
      AND my_code <> p_your_code
      AND your_code IS NULL;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cập nhật mã giới thiệu không thành công'
            USING ERRCODE = 'P0002';
    END IF;

    -- Lấy accountId của người giới thiệu
    SELECT account_id
    INTO v_your_account_id
    FROM recommend
    WHERE my_code = p_your_code;

    -- Lấy ví của tôi
    SELECT id
    INTO v_my_wallet_id
    FROM wallet
    WHERE account_id = p_account_id
      AND type = '1';

    -- Lấy ví của người giới thiệu
    SELECT id
    INTO v_your_wallet_id
    FROM wallet
    WHERE account_id = v_your_account_id
      AND type = '1';

    IF v_my_wallet_id IS NULL THEN
        RAISE EXCEPTION 'Không tìm thấy ví của tôi'
            USING ERRCODE = 'P0003';
    END IF;

    IF v_your_wallet_id IS NULL THEN
        RAISE EXCEPTION 'Không tìm thấy ví người giới thiệu'
            USING ERRCODE = 'P0004';
    END IF;

    -- Cộng tiền cho tôi
    UPDATE wallet
    SET amount = amount + 25000,
        update_time = CURRENT_TIMESTAMP
    WHERE id = v_my_wallet_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cập nhật ví của tôi không thành công'
            USING ERRCODE = 'P0005';
    END IF;

    -- Ghi biến động số dư của tôi
    INSERT INTO balance_fluctuation (
        amount,
        type,
        pay_hook_id,
        wallet_id,
        create_time
    )
    VALUES (
        25000,
        'recommend',
        NULL,
        v_my_wallet_id,
        CURRENT_TIMESTAMP
    );

    -- Cộng tiền cho người giới thiệu
    UPDATE wallet
    SET amount = amount + 25000,
        update_time = CURRENT_TIMESTAMP
    WHERE id = v_your_wallet_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Cập nhật ví của người giới thiệu không thành công'
            USING ERRCODE = 'P0006';
    END IF;

    -- Ghi biến động số dư của người giới thiệu
    INSERT INTO balance_fluctuation (
        amount,
        type,
        pay_hook_id,
        wallet_id,
        create_time
    )
    VALUES (
        25000,
        'recommend',
        NULL,
        v_your_wallet_id,
        CURRENT_TIMESTAMP
    );

    -- Trả về recommend
    RETURN QUERY
    SELECT *
    FROM recommend
    WHERE account_id = p_account_id;
END;
$$;

CREATE OR REPLACE FUNCTION create_team (
    p_name VARCHAR(255),
    p_type VARCHAR(255),
    p_admin_account_id UUID
)
RETURNS team
LANGUAGE plpgsql
AS $$
DECLARE
    v_team team;
BEGIN
    -- Kiểm tra tài khoản có phải admin không
    IF NOT EXISTS (
        SELECT 1
        FROM account_information ai
        WHERE ai.account_id = p_admin_account_id
          AND ai.account_type IN ('admin')
    ) THEN
        RAISE EXCEPTION 'Tài khoản không có quyền tạo team';
    END IF;

    -- Tạo team
    INSERT INTO team (
        name,
        type,
        account_id
    )
    VALUES (
        p_name,
        p_type,
        p_admin_account_id
    )
    RETURNING *
    INTO v_team;

    RETURN v_team;
END;
$$;


CREATE OR REPLACE FUNCTION add_team_member (
    p_team_id UUID,
    p_account_id UUID,
    p_admin_account_id UUID,
    p_role VARCHAR(50) DEFAULT 'member'
)
RETURNS team_member
LANGUAGE plpgsql
AS $$
DECLARE
    v_team_member team_member;
BEGIN
    -- 1. Người thêm phải là admin
    IF NOT EXISTS (
        SELECT 1
        FROM account_information ai
        JOIN account a
            ON a.id = ai.account_id
        WHERE ai.account_id = p_admin_account_id
          AND ai.account_type IN ('admin')
          AND a.is_delete = FALSE
    ) THEN
        RAISE EXCEPTION 'Tài khoản không có quyền thêm thành viên vào team';
    END IF;

    -- 2. Kiểm tra team tồn tại
    IF NOT EXISTS (
        SELECT 1
        FROM team t
        WHERE t.id = p_team_id
          AND t.is_delete = FALSE
    ) THEN
        RAISE EXCEPTION 'Team không tồn tại hoặc đã bị xóa';
    END IF;

    -- 3. Kiểm tra account được thêm tồn tại
    IF NOT EXISTS (
        SELECT 1
        FROM account a
        WHERE a.id = p_account_id
          AND a.is_delete = FALSE
    ) THEN
        RAISE EXCEPTION 'Tài khoản được thêm không tồn tại hoặc đã bị xóa';
    END IF;

    -- 4. Kiểm tra role
    IF p_role NOT IN ('leader', 'member') THEN
        RAISE EXCEPTION 'Role không hợp lệ: %', p_role;
    END IF;

    -- 5. Thêm mới hoặc khôi phục thành viên đã tồn tại
    INSERT INTO team_member (
        team_id,
        account_id,
        role,
        is_delete
    )
    VALUES (
        p_team_id,
        p_account_id,
        p_role,
        FALSE
    )
    ON CONFLICT (team_id, account_id)
    DO UPDATE SET
        is_delete = FALSE
    RETURNING *
    INTO v_team_member;

    RETURN v_team_member;
END;
$$;

CREATE OR REPLACE FUNCTION lock_team (
    p_id UUID,
    p_is_lock BOOLEAN,
	p_admin_account_id UUID
)
RETURNS team
LANGUAGE plpgsql
AS $$
DECLARE
    v_team team;
BEGIN
    UPDATE team
    SET is_lock = p_is_lock
    WHERE id = p_id
	  AND account_id = p_admin_account_id
      AND is_delete = FALSE
    RETURNING *
    INTO v_team;

    RETURN v_team;
END;
$$;

CREATE OR REPLACE FUNCTION lock_team_member (
    p_id UUID,
    p_is_lock BOOLEAN,
    p_leader_account_id UUID
)
RETURNS team_member
LANGUAGE plpgsql
AS $$
DECLARE
    v_team_member team_member;
BEGIN
    -- Kiểm tra người thực hiện có phải leader của team hay không
    IF NOT EXISTS (
        SELECT 1
        FROM team_member tm_target
        JOIN team_member tm_leader
            ON tm_leader.team_id = tm_target.team_id
        WHERE tm_target.id = p_id
          AND tm_target.is_delete = FALSE
          AND tm_leader.account_id = p_leader_account_id
          AND tm_leader.role = 'leader'
          AND tm_leader.is_delete = FALSE
          -- AND tm_leader.is_lock = FALSE
    ) THEN
        RAISE EXCEPTION 'Account is not the leader of this team';
    END IF;

    -- Cập nhật lock
    UPDATE team_member
    SET is_lock = p_is_lock
    WHERE id = p_id
      AND is_delete = FALSE
    RETURNING *
    INTO v_team_member;

    RETURN v_team_member;
END;
$$;

CREATE OR REPLACE FUNCTION edit_team (
    p_id UUID,
	p_name VARCHAR(255),
	p_admin_account_id UUID
)
RETURNS team
LANGUAGE plpgsql
AS $$
DECLARE
    v_team team;
BEGIN
    UPDATE team
    SET name = p_name
    WHERE id = p_id
	  AND account_id = p_admin_account_id
      AND is_delete = FALSE
    RETURNING *
    INTO v_team;

    RETURN v_team;
END;
$$;

CREATE OR REPLACE FUNCTION delete_team (
    p_id UUID,
	p_admin_account_id UUID
)
RETURNS team
LANGUAGE plpgsql
AS $$
DECLARE
    v_team team;
BEGIN
    UPDATE team
    SET is_delete = TRUE
    WHERE id = p_id
	  AND account_id = p_admin_account_id
      AND is_delete = FALSE
    RETURNING *
    INTO v_team;

    RETURN v_team;
END;
$$;

CREATE OR REPLACE FUNCTION delete_team_member (
    p_id UUID,
    p_leader_account_id UUID
)
RETURNS team_member
LANGUAGE plpgsql
AS $$
DECLARE
    v_team_member team_member;
BEGIN
    -- Kiểm tra người thực hiện có phải leader của team hay không
    IF NOT EXISTS (
        SELECT 1
        FROM team_member tm_target
        JOIN team_member tm_leader
            ON tm_leader.team_id = tm_target.team_id
        WHERE tm_target.id = p_id
          AND tm_target.is_delete = FALSE
          AND tm_leader.account_id = p_leader_account_id
          AND tm_leader.role = 'leader'
          AND tm_leader.is_delete = FALSE
          AND tm_leader.is_lock = FALSE
    ) THEN
        RAISE EXCEPTION 'Account is not the leader of this team';
    END IF;

    -- Cập nhật lock
    UPDATE team_member
    SET is_delete = TRUE
    WHERE id = p_id
      AND is_delete = FALSE
    RETURNING *
    INTO v_team_member;

    RETURN v_team_member;
END;
$$;




CREATE OR REPLACE FUNCTION admin_create_invitation (
    p_title VARCHAR(255),
    p_content TEXT,
    p_office VARCHAR(255),
    p_type VARCHAR(255),
    p_admin_account_id UUID,
    p_member_account_id UUID
)
RETURNS SETOF my_admin
LANGUAGE plpgsql
AS $$
DECLARE
    v_my_admin my_admin%ROWTYPE;
    v_old_status VARCHAR(255);
BEGIN

    -- 1. Kiểm tra tài khoản admin
    IF NOT EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_admin_account_id
          AND account_type = 'admin'
    ) THEN
        RAISE EXCEPTION 'Invalid admin account';
    END IF;

    -- 2. Kiểm tra tài khoản member
    IF NOT EXISTS (
        SELECT 1
        FROM account_information
        WHERE account_id = p_member_account_id
          AND account_type = 'member'
    ) THEN
        RAISE EXCEPTION 'Invalid member account';
    END IF;

    -- 3. Kiểm tra type
    IF p_type IS NULL OR p_type NOT IN ('worker', 'freelancer') THEN
        RAISE EXCEPTION 'Invalid my_admin type';
    END IF;

    -- 4. Tìm bản ghi hiện tại và khóa
    SELECT *
    INTO v_my_admin
    FROM my_admin
    WHERE admin_account_id = p_admin_account_id
      AND member_account_id = p_member_account_id
    FOR UPDATE;

    IF FOUND THEN

        v_old_status := v_my_admin.status;

        -- 5. Kiểm tra trạng thái được phép mời lại
        IF v_my_admin.status NOT IN (
            'refused',
            'leaved',
            'cancel_invited'
        ) THEN
            RAISE EXCEPTION
                'Cannot reinvite with current status: %',
                v_my_admin.status;
        END IF;

        -- 6. Lưu lịch sử dữ liệu cũ
        INSERT INTO my_admin_change (
            title,
            content,
            is_lock,
            is_delete,
            office,
            type,
            status,
            admin_account_id,
            member_account_id,
            my_admin_id
        )
        VALUES (
            v_my_admin.title,
            v_my_admin.content,
            v_my_admin.is_lock,
            v_my_admin.is_delete,
            v_my_admin.office,
            v_my_admin.type,
            v_my_admin.status,
            v_my_admin.admin_account_id,
            v_my_admin.member_account_id,
            v_my_admin.id
        );

        -- 7. Cập nhật thành lời mời mới
        UPDATE my_admin
        SET
            title = p_title,
            content = p_content,
            is_lock = FALSE,
            is_delete = FALSE,
            office = p_office,
            type = p_type,
            status = 'invited',
            update_time = CURRENT_TIMESTAMP
        WHERE id = v_my_admin.id
        RETURNING * INTO v_my_admin;

    ELSE

        -- 8. Tạo lời mời mới
        INSERT INTO my_admin (
            title,
            content,
            is_lock,
            is_delete,
            office,
            type,
            status,
            admin_account_id,
            member_account_id
        )
        VALUES (
            p_title,
            p_content,
            FALSE,
            FALSE,
            p_office,
            p_type,
            'invited',
            p_admin_account_id,
            p_member_account_id
        )
        RETURNING * INTO v_my_admin;

        v_old_status := '';

        -- 9. Lưu lịch sử tạo mới
        INSERT INTO my_admin_change (
            title,
            content,
            is_lock,
            is_delete,
            office,
            type,
            status,
            admin_account_id,
            member_account_id,
            my_admin_id
        )
        VALUES (
            v_my_admin.title,
            v_my_admin.content,
            v_my_admin.is_lock,
            v_my_admin.is_delete,
            v_my_admin.office,
            v_my_admin.type,
            v_my_admin.status,
            v_my_admin.admin_account_id,
            v_my_admin.member_account_id,
            v_my_admin.id
        );

    END IF;

    -- 10. Ghi nhận thay đổi trạng thái
    INSERT INTO my_admin_processed_statistics (
        my_admin_id,
        old_status,
        new_status,
        is_processed
    )
    VALUES (
        v_my_admin.id,
        v_old_status,
        v_my_admin.status,
        FALSE
    );

    -- 11. Trả về bản ghi
    RETURN NEXT v_my_admin;
    RETURN;

END;
$$;




CREATE OR REPLACE FUNCTION my_admin_transition (
    p_my_admin_id UUID,
    p_account_id UUID,
    p_new_status VARCHAR,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE plpgsql
AS $$
DECLARE
    v_my_admin my_admin%ROWTYPE;
	v_old_status VARCHAR(255);
BEGIN
    -- Khóa bản ghi
    SELECT *
    INTO v_my_admin
    FROM my_admin
    WHERE id = p_my_admin_id
    FOR UPDATE;

	v_old_status := v_my_admin.status;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'my_admin_not_found';
    END IF;

    IF v_my_admin.is_lock THEN
        RAISE EXCEPTION 'my_admin_is_locked';
    END IF;

    IF v_my_admin.is_delete THEN
        RAISE EXCEPTION 'my_admin_is_deleted';
    END IF;

    -- Kiểm tra trạng thái và quyền
    IF p_new_status IN ('joined', 'refuse') THEN

        IF v_my_admin.status <> 'invited' THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF p_account_id <> v_my_admin.member_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSIF p_new_status = 'cancel_invited' THEN

        IF v_my_admin.status <> 'invited' THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF p_account_id <> v_my_admin.admin_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSIF p_new_status = 'required_leave' THEN

        IF v_my_admin.status <> 'joined' THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF p_account_id <> v_my_admin.admin_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSIF p_new_status = 'required_resignation' THEN

        IF v_my_admin.status <> 'joined' THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF p_account_id <> v_my_admin.member_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSIF p_new_status = 'leaved' THEN

        IF v_my_admin.status NOT IN (
            'required_leave',
            'required_resignation'
        ) THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF v_my_admin.status = 'required_leave'
           AND p_account_id <> v_my_admin.member_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

        IF v_my_admin.status = 'required_resignation'
           AND p_account_id <> v_my_admin.admin_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSIF p_new_status = 'joined' THEN

        IF v_my_admin.status NOT IN (
            'required_leave',
            'required_resignation'
        ) THEN
            RAISE EXCEPTION 'invalid_current_status';
        END IF;

        IF v_my_admin.status = 'required_leave'
           AND p_account_id <> v_my_admin.admin_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

        IF v_my_admin.status = 'required_resignation'
           AND p_account_id <> v_my_admin.member_account_id THEN
            RAISE EXCEPTION 'permission_denied';
        END IF;

    ELSE
        RAISE EXCEPTION 'invalid_new_status';
    END IF;

	-- Ghi nhận sự thay đổi status để xử lý thống kê nền
	IF v_old_status IS DISTINCT FROM p_new_status THEN
	    INSERT INTO my_admin_processed_statistics (
	        my_admin_id,
	        old_status,
	        new_status,
	        is_processed
	    )
	    VALUES (
	        v_my_admin.id,
	        v_old_status,
	        p_new_status,
	        FALSE
	    );
	END IF;

    -- Cập nhật thông tin và trạng thái
    UPDATE my_admin
    SET
        title = p_title,
        content = p_content,
        status = p_new_status,
        update_time = CURRENT_TIMESTAMP
    WHERE id = p_my_admin_id
    RETURNING * INTO v_my_admin;

    -- Lưu lịch sử
    INSERT INTO my_admin_change (
        title,
        content,
        is_lock,
        is_delete,
        office,
        type,
        status,
        admin_account_id,
        member_account_id,
        my_admin_id
    )
    VALUES (
        v_my_admin.title,
        v_my_admin.content,
        v_my_admin.is_lock,
        v_my_admin.is_delete,
        v_my_admin.office,
        v_my_admin.type,
        v_my_admin.status,
        v_my_admin.admin_account_id,
        v_my_admin.member_account_id,
        v_my_admin.id
    );

    RETURN v_my_admin;
END;
$$;


CREATE OR REPLACE FUNCTION admin_cancel_invitation (
    p_my_admin_id UUID,
    p_admin_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_admin_account_id,
        'cancel_invited',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION member_join (
    p_my_admin_id UUID,
    p_member_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_member_account_id,
        'joined',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION member_refuse (
    p_my_admin_id UUID,
    p_member_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_member_account_id,
        'refused',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION admin_require_leave (
    p_my_admin_id UUID,
    p_admin_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_admin_account_id,
        'required_leave',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION admin_cancel_require_leave (
    p_my_admin_id UUID,
    p_admin_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_admin_account_id,
        'joined',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION member_require_resignation (
    p_my_admin_id UUID,
    p_member_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_member_account_id,
        'required_resignation',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION member_cancel_require_resignation (
    p_my_admin_id UUID,
    p_member_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_member_account_id,
        'joined',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION member_agree_require_leave (
    p_my_admin_id UUID,
    p_member_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_member_account_id,
        'leaved',
        p_title,
        p_content
    );
$$;


CREATE OR REPLACE FUNCTION admin_agree_require_resignation (
    p_my_admin_id UUID,
    p_admin_account_id UUID,
    p_title VARCHAR(255),
    p_content TEXT
)
RETURNS my_admin
LANGUAGE sql
AS $$
    SELECT my_admin_transition(
        p_my_admin_id,
        p_admin_account_id,
        'leaved',
        p_title,
        p_content
    );
$$;