CREATE OR REPLACE FUNCTION signin (
    p_user_name VARCHAR(100),
    p_password VARCHAR(100)
)
RETURNS SETOF account
LANGUAGE sql
AS $$
    SELECT *
    FROM account
    WHERE is_delete = FALSE
	  AND user_name = p_user_name
      AND password = p_password;
$$;

CREATE OR REPLACE FUNCTION check_forget_password (
    p_user_name VARCHAR(100),
    p_phone VARCHAR(15)
)
RETURNS SETOF account
LANGUAGE sql
AS $$
    SELECT *
    FROM account
    WHERE is_delete = FALSE
      AND user_name = p_user_name
      AND phone = p_phone;
$$;

-- DROP FUNCTION IF EXISTS get_members(
--     INT,
--     INT,
--     UUID,
--     UUID
-- );
CREATE OR REPLACE FUNCTION get_members (
    p_page INT,
    p_size INT,
    p_account_id UUID,
    p_searched_account_id UUID DEFAULT NULL
)
RETURNS TABLE (
    items JSONB,
    total_count BIGINT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_added_by_id UUID;
BEGIN

    SELECT ai.added_by_id
    INTO v_added_by_id
    FROM account_information ai
    WHERE ai.account_id = p_account_id;

    IF v_added_by_id IS NULL THEN
        RETURN QUERY
        SELECT
            '[]'::JSONB,
            0::BIGINT;

        RETURN;
    END IF;

    RETURN QUERY
    SELECT
        COALESCE(
            JSONB_AGG(to_jsonb(x) ORDER BY x.id DESC),
            '[]'::JSONB
        ) AS items,

        COUNT(*)::BIGINT AS total_count

    FROM (
        SELECT a.*
        FROM account a
        JOIN account_information ai
            ON ai.account_id = a.id
        WHERE a.is_delete = FALSE
          AND ai.added_by_id = v_added_by_id
          AND (
              p_searched_account_id IS NULL
              OR a.id = p_searched_account_id
          )
        ORDER BY a.id DESC
        LIMIT p_size
        OFFSET (p_page - 1) * p_size
    ) x;

END;
$$;

CREATE OR REPLACE FUNCTION get_all_members (
    p_added_by_id UUID
)
RETURNS SETOF account
LANGUAGE sql
AS $$
    SELECT a.*
    FROM account a
    JOIN account_information ai
        ON ai.account_id = a.id
    WHERE
        a.is_delete = FALSE
        AND (
            p_added_by_id IS NULL
            OR ai.added_by_id = p_added_by_id
        );
$$;

-- DROP FUNCTION get_account_information(UUID);
CREATE OR REPLACE FUNCTION get_account_information (
    p_id UUID
)
RETURNS SETOF account_information
LANGUAGE sql
AS $$
    SELECT ai.*
    FROM account_information ai
    JOIN account a ON a.id = ai.account_id
    WHERE
        a.is_delete = FALSE
        AND (p_id IS NULL OR ai.account_id = p_id);
$$;
--> chuyen sang dung
CREATE OR REPLACE FUNCTION get_my_account_information (
    p_account_id UUID
)
RETURNS SETOF account_information
LANGUAGE sql
AS $$
    SELECT *
    FROM account_information
    WHERE account_id = p_account_id;
$$;

CREATE OR REPLACE FUNCTION get_me (
    p_id UUID
)
RETURNS SETOF account
LANGUAGE sql
AS $$
    SELECT *
    FROM account
    WHERE is_delete = FALSE
      AND id = p_id;
$$;

CREATE OR REPLACE FUNCTION get_account_with_id (
    p_id UUID
)
RETURNS SETOF account
LANGUAGE sql
AS $$
    SELECT *
    FROM account
    WHERE is_delete = FALSE
      AND id = p_id;
$$;

--  WITH chatRoomRole
CREATE OR REPLACE FUNCTION get_reply_accounts (
    p_page INT,
    p_size INT,
    p_chat_room_id UUID
)
RETURNS TABLE (
    items JSONB,
    total_count BIGINT
)
LANGUAGE sql
AS $$
    WITH filtered_accounts AS (
        SELECT a.*
        FROM account a
        INNER JOIN chat_room_role crr
            ON crr.authorized_account_id = a.id
        WHERE
            a.is_delete = False
            AND crr.status = 'normal'
            AND crr.chat_room_id = p_chat_room_id
    ),
    counted AS (
        SELECT
            fa.*,
            COUNT(*) OVER () AS total_count
        FROM filtered_accounts fa
    ),
    paginated AS (
        SELECT *
        FROM counted
        ORDER BY
            (
                SELECT string_agg(
                    x.value,
                    ' '
                    ORDER BY x.ordinality DESC
                )
                FROM regexp_split_to_table(
                    trim(last_name),
                    '\s+'
                ) WITH ORDINALITY AS x(value, ordinality)
            ) COLLATE "vi-x-icu",

            (
                SELECT string_agg(
                    x.value,
                    ' '
                    ORDER BY x.ordinality DESC
                )
                FROM regexp_split_to_table(
                    trim(first_name),
                    '\s+'
                ) WITH ORDINALITY AS x(value, ordinality)
            ) COLLATE "vi-x-icu",

            id ASC

        LIMIT p_size
        OFFSET (p_page - 1) * p_size
    )
    SELECT
        COALESCE(
            jsonb_agg(
                to_jsonb(paginated)
                - 'total_count'
                ORDER BY
                    (
                        SELECT string_agg(
                            x.value,
                            ' '
                            ORDER BY x.ordinality DESC
                        )
                        FROM regexp_split_to_table(
                            trim(paginated.last_name),
                            '\s+'
                        ) WITH ORDINALITY AS x(value, ordinality)
                    ),
                    (
                        SELECT string_agg(
                            x.value,
                            ' '
                            ORDER BY x.ordinality DESC
                        )
                        FROM regexp_split_to_table(
                            trim(paginated.first_name),
                            '\s+'
                        ) WITH ORDINALITY AS x(value, ordinality)
                    ),
                    paginated.id ASC
            ),
            '[]'::jsonb
        ) AS items,

        COALESCE(
            MAX(paginated.total_count),
            0
        )::BIGINT AS total_count

    FROM paginated;
$$;

-- DROP FUNCTION IF EXISTS get_not_reply_accounts (
--     INT,
--     INT,
--     UUID,
--     UUID
-- );
CREATE OR REPLACE FUNCTION get_not_reply_accounts (
    p_page INT,
    p_size INT,
    p_chat_room_id UUID,
    p_account_id UUID
)
RETURNS TABLE (
    items JSONB,
    total_count BIGINT
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_added_by_id UUID;
BEGIN

    -- Lấy added_by_id của account hiện tại
    SELECT ai.added_by_id
    INTO v_added_by_id
    FROM account_information ai
    WHERE ai.account_id = p_account_id;

    RETURN QUERY
    SELECT
        COALESCE(
            JSONB_AGG(
                to_jsonb(x)
                ORDER BY
                    x.last_name_sort,
                    x.first_name_sort,
                    x.id ASC
            ),
            '[]'::JSONB
        ) AS items,

        COUNT(*)::BIGINT AS total_count

    FROM (
        SELECT
            a.id,
            a.user_name,
            a.password,
            a.first_name,
            a.last_name,
            a.is_delete,

            -- Dùng để sort last_name
            (
                SELECT string_agg(
                    s.value,
                    ' '
                    ORDER BY s.ordinal DESC
                )
                FROM regexp_split_to_table(
                    trim(a.last_name),
                    '\s+'
                ) WITH ORDINALITY AS s(value, ordinal)
            ) COLLATE "vi-x-icu" AS last_name_sort,

            -- Dùng để sort first_name
            (
                SELECT string_agg(
                    s.value,
                    ' '
                    ORDER BY s.ordinal DESC
                )
                FROM regexp_split_to_table(
                    trim(a.first_name),
                    '\s+'
                ) WITH ORDINALITY AS s(value, ordinal)
            ) COLLATE "vi-x-icu" AS first_name_sort

        FROM account a

        INNER JOIN account_information ai
            ON ai.account_id = a.id

        LEFT JOIN chat_room_role crr
            ON crr.authorized_account_id = a.id
            AND crr.chat_room_id = p_chat_room_id
            AND crr.status = 'normal'

        WHERE
            a.is_delete = FALSE
            AND ai.added_by_id = v_added_by_id
            AND crr.id IS NULL

        ORDER BY
            last_name_sort,
            first_name_sort,
            a.id ASC

        LIMIT p_size
        OFFSET (p_page - 1) * p_size

    ) x;

END;
$$;

CREATE OR REPLACE FUNCTION get_account_receive_message (
    p_zalo_oa_id UUID,
    p_account_id UUID
)
RETURNS SETOF account_receive_message
LANGUAGE sql
AS $$
    SELECT *
    FROM account_receive_message
    WHERE account_id = p_account_id
      AND zalo_oa_id = p_zalo_oa_id;
$$;

CREATE OR REPLACE FUNCTION get_my_recommend (
    p_account_id UUID
)
RETURNS SETOF recommend
LANGUAGE sql
AS $$
    SELECT *
    FROM recommend
    WHERE account_id = p_account_id;
$$;

CREATE OR REPLACE FUNCTION get_teams (
    p_admin_account_id UUID,
    p_limit INT DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS TABLE (
    items JSONB,
    next_cursor UUID
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_limit INT;
BEGIN
    v_limit := LEAST(GREATEST(p_limit, 1), 100);

    RETURN QUERY
    WITH data AS (
        SELECT
            t.id,
            t.name,
            t.type,
            t.is_lock,
            t.is_delete,
            t.account_id,
            t.create_time
        FROM team t
        WHERE t.account_id = p_admin_account_id
          AND t.is_delete = FALSE
          AND (
              p_cursor IS NULL
              OR t.id < p_cursor
          )
        ORDER BY t.id DESC
        LIMIT v_limit
    )
    SELECT
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', d.id,
                    'name', d.name,
                    'type', d.type,
                    'is_lock', d.is_lock,
                    'is_delete', d.is_delete,
                    'account_id', d.account_id,
                    'create_time', d.create_time
                )
                ORDER BY d.id DESC
            ),
            '[]'::JSONB
        ) AS items,

        (
            SELECT d2.id
            FROM data d2
            ORDER BY d2.id ASC
            LIMIT 1
        ) AS next_cursor

    FROM data d;
END;
$$;

CREATE OR REPLACE FUNCTION get_team_members (
    p_team_id UUID,
    p_limit INT DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS TABLE (
    items JSONB,
    next_cursor UUID
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_limit INT;
BEGIN
    v_limit := LEAST(GREATEST(p_limit, 1), 100);

    RETURN QUERY
    WITH data AS (
        SELECT
            tm.id,
            tm.team_id,
            tm.account_id,
            tm.role,
            tm.is_lock,
            tm.is_delete,
            tm.create_time
        FROM team_member tm
        WHERE tm.team_id = p_team_id
          AND tm.role = 'member'
          AND tm.is_delete = FALSE
          AND (
              p_cursor IS NULL
              OR tm.id < p_cursor
          )
        ORDER BY tm.id DESC
        LIMIT v_limit
    )
    SELECT
        COALESCE(
            jsonb_agg(
                jsonb_build_object(
                    'id', d.id,
                    'team_id', d.team_id,
                    'account_id', d.account_id,
                    'role', d.role,
                    'is_lock', d.is_lock,
                    'is_delete', d.is_delete,
                    'create_time', d.create_time
                )
                ORDER BY d.id DESC
            ),
            '[]'::JSONB
        ) AS items,

        (
            SELECT d2.id
            FROM data d2
            ORDER BY d2.id ASC
            LIMIT 1
        ) AS next_cursor

    FROM data d;
END;
$$;

CREATE OR REPLACE FUNCTION get_team_leader(
    p_team_id UUID
)
RETURNS team_member
LANGUAGE plpgsql
AS $$
DECLARE
    v_team_member team_member;
BEGIN
    SELECT tm.*
    INTO v_team_member
    FROM team_member tm
    WHERE tm.team_id = p_team_id
      AND tm.role = 'leader'
      AND tm.is_delete = FALSE
    LIMIT 1;

    RETURN v_team_member;
END;
$$;

CREATE OR REPLACE FUNCTION get_team_by_id(
    p_id UUID
)
RETURNS team
LANGUAGE plpgsql
AS $$
DECLARE
    v_team team;
BEGIN
    SELECT *
    INTO v_team
    FROM team
    WHERE id = p_id
      AND is_delete = FALSE;

    RETURN v_team;
END;
$$;

CREATE OR REPLACE FUNCTION get_my_team_members (
    p_account_id UUID,
    p_limit INTEGER DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_items JSONB;
    v_next_cursor UUID;
    v_has_more BOOLEAN;
BEGIN
    p_limit := LEAST(GREATEST(p_limit, 1), 100);

    WITH filtered AS (
        SELECT tm.*
        FROM team_member tm
        WHERE tm.account_id = p_account_id
          AND tm.is_delete = FALSE
          AND (p_cursor IS NULL OR tm.id < p_cursor)
        ORDER BY tm.id DESC
        LIMIT p_limit + 1
    ),
    numbered AS (
        SELECT
            *,
            ROW_NUMBER() OVER (ORDER BY id DESC) AS rn
        FROM filtered
    )
    SELECT
        COALESCE(
            JSONB_AGG(
                TO_JSONB(n) - 'rn'
                ORDER BY n.id DESC
            ) FILTER (WHERE n.rn <= p_limit),
            '[]'::JSONB
        ),
        BOOL_OR(n.rn > p_limit),
        (
            ARRAY_AGG(n.id ORDER BY n.id ASC)
            FILTER (WHERE n.rn <= p_limit)
        )[1]
    INTO
        v_items,
        v_has_more,
        v_next_cursor
    FROM numbered n;

    RETURN JSONB_BUILD_OBJECT(
        'items', v_items,
        'next_cursor',
            CASE
                WHEN v_has_more THEN v_next_cursor
                ELSE NULL
            END
    );
END;
$$;


CREATE OR REPLACE FUNCTION get_my_members_v1 (
    p_admin_account_id UUID,
    p_is_lock BOOLEAN DEFAULT NULL,
    p_type VARCHAR DEFAULT NULL,
    p_status VARCHAR DEFAULT NULL,
    p_limit INTEGER DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_last_create_time TIMESTAMPTZ;
    v_last_id UUID;

    v_limit INTEGER;
    v_items JSONB;
    v_next_cursor TEXT;
    v_has_more BOOLEAN;
BEGIN
    v_limit := LEAST(GREATEST(COALESCE(p_limit, 20), 1), 100);

    IF p_cursor IS NOT NULL THEN
        v_last_create_time :=
            (p_cursor::JSONB ->> 'create_time')::TIMESTAMPTZ;

        v_last_id :=
            (p_cursor::JSONB ->> 'id')::UUID;
    END IF;

    WITH filtered AS (
        SELECT
            ma.*
        FROM my_admin ma
        WHERE ma.admin_account_id = p_admin_account_id
            AND (p_is_lock IS NULL OR ma.is_lock = p_is_lock)
            AND (p_type IS NULL OR ma.type = p_type)
            AND (p_status IS NULL OR ma.status = p_status)
            AND (
                p_cursor IS NULL
                OR (ma.create_time, ma.id) <
                   (v_last_create_time, v_last_id)
            )
        ORDER BY ma.create_time DESC, ma.id DESC
        LIMIT v_limit + 1
    ),
    limited AS (
        SELECT *
        FROM filtered
        ORDER BY create_time DESC, id DESC
        LIMIT v_limit
    )
    SELECT
        COALESCE(
            jsonb_agg(
                to_jsonb(limited)
                ORDER BY create_time DESC, id DESC
            ),
            '[]'::JSONB
        ),
        (SELECT COUNT(*) > v_limit FROM filtered)
    INTO v_items, v_has_more
    FROM limited;

    IF v_has_more AND jsonb_array_length(v_items) > 0 THEN
        v_next_cursor := jsonb_build_object(
            'create_time', v_items -> -1 ->> 'create_time',
            'id', v_items -> -1 ->> 'id'
        )::TEXT;
    END IF;

    RETURN jsonb_build_object(
        'items', v_items,
        'next_cursor', v_next_cursor
    );
END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin (
    p_admin_account_id UUID DEFAULT NULL,
	p_member_account_id UUID DEFAULT NULL,
    p_is_lock BOOLEAN DEFAULT NULL,
    p_type VARCHAR DEFAULT NULL,
    p_status VARCHAR DEFAULT NULL,
    p_limit INTEGER DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_last_create_time TIMESTAMPTZ;
    v_last_id UUID;

    v_limit INTEGER;
    v_items JSONB;
    v_next_cursor TEXT;
    v_has_more BOOLEAN;
BEGIN
    v_limit := LEAST(GREATEST(COALESCE(p_limit, 20), 1), 100);

    IF p_cursor IS NOT NULL THEN
        v_last_create_time :=
            (p_cursor::JSONB ->> 'create_time')::TIMESTAMPTZ;

        v_last_id :=
            (p_cursor::JSONB ->> 'id')::UUID;
    END IF;

    WITH filtered AS (
        SELECT
            ma.*
        FROM my_admin ma
        WHERE (p_admin_account_id IS NULL OR ma.admin_account_id = p_admin_account_id)
    		AND (p_member_account_id IS NULL OR ma.member_account_id = p_member_account_id)
            AND (p_is_lock IS NULL OR ma.is_lock = p_is_lock)
            AND (p_type IS NULL OR ma.type = p_type)
            AND (p_status IS NULL OR ma.status = p_status)
            AND (
                p_cursor IS NULL
                OR (ma.create_time, ma.id) <
                   (v_last_create_time, v_last_id)
            )
        ORDER BY ma.create_time DESC, ma.id DESC
        LIMIT v_limit + 1
    ),
    limited AS (
        SELECT *
        FROM filtered
        ORDER BY create_time DESC, id DESC
        LIMIT v_limit
    )
    SELECT
        COALESCE(
            jsonb_agg(
                to_jsonb(limited)
                ORDER BY create_time DESC, id DESC
            ),
            '[]'::JSONB
        ),
        (SELECT COUNT(*) > v_limit FROM filtered)
    INTO v_items, v_has_more
    FROM limited;

    IF v_has_more AND jsonb_array_length(v_items) > 0 THEN
        v_next_cursor := jsonb_build_object(
            'create_time', v_items -> -1 ->> 'create_time',
            'id', v_items -> -1 ->> 'id'
        )::TEXT;
    END IF;

    RETURN jsonb_build_object(
        'items', v_items,
        'next_cursor', v_next_cursor
    );
END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_by_id (
    p_id UUID
)
RETURNS SETOF my_admin
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT *
    FROM my_admin
    WHERE id = p_id;
END;
$$;

CREATE OR REPLACE FUNCTION get_my_member_v1_by_member_account_id (
	p_admin_account_id UUID,
    p_member_account_id UUID
)
RETURNS SETOF my_admin
LANGUAGE plpgsql
AS $$
BEGIN

    RETURN QUERY
    SELECT *
    FROM my_admin
    WHERE admin_account_id = p_admin_account_id and member_account_id = p_member_account_id
    ORDER BY create_time DESC;

END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_by_fk (
	p_admin_account_id UUID,
    p_member_account_id UUID
)
RETURNS SETOF my_admin
LANGUAGE plpgsql
AS $$
BEGIN

    RETURN QUERY
    SELECT *
    FROM my_admin
    WHERE admin_account_id = p_admin_account_id and member_account_id = p_member_account_id;

END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_statistics_admin (
    p_admin_account_id UUID
)
RETURNS SETOF my_admin_statistics_admin
LANGUAGE plpgsql
AS $$
BEGIN
    IF p_admin_account_id IS NULL THEN
        RAISE EXCEPTION 'admin_account_id is required';
    END IF;

    RETURN QUERY
    SELECT *
    FROM my_admin_statistics_admin
    WHERE admin_account_id = p_admin_account_id;
END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_statistics_member (
    p_member_account_id UUID
)
RETURNS SETOF my_admin_statistics_member
LANGUAGE plpgsql
AS $$
BEGIN
    IF p_member_account_id IS NULL THEN
        RAISE EXCEPTION 'member_account_id is required';
    END IF;

    RETURN QUERY
    SELECT *
    FROM my_admin_statistics_member
    WHERE member_account_id = p_member_account_id;
END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_statistics_admin_member (
    p_admin_account_id UUID,
    p_member_account_id UUID
)
RETURNS SETOF my_admin_statistics_admin_member
LANGUAGE plpgsql
AS $$
BEGIN
    IF p_admin_account_id IS NULL THEN
        RAISE EXCEPTION 'admin_account_id is required';
    END IF;

    IF p_member_account_id IS NULL THEN
        RAISE EXCEPTION 'member_account_id is required';
    END IF;

    RETURN QUERY
    SELECT *
    FROM my_admin_statistics_admin_member
    WHERE admin_account_id = p_admin_account_id
      AND member_account_id = p_member_account_id;
END;
$$;

CREATE OR REPLACE FUNCTION get_my_admin_changes_by_fk (
    p_my_admin_id UUID,
    p_limit INTEGER DEFAULT 20,
    p_cursor UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_limit INTEGER;
    v_result JSONB;
BEGIN
    v_limit := LEAST(GREATEST(COALESCE(p_limit, 20), 1), 100);

    WITH cursor_data AS (
        SELECT create_time, id
        FROM my_admin_change
        WHERE id = p_cursor
          AND my_admin_id = p_my_admin_id
    ),
    filtered AS (
        SELECT mac.*
        FROM my_admin_change mac
        WHERE mac.my_admin_id = p_my_admin_id
          AND (
              p_cursor IS NULL
              OR (
                  EXISTS (SELECT 1 FROM cursor_data)
                  AND (mac.create_time, mac.id) < (
                      SELECT create_time, id
                      FROM cursor_data
                  )
              )
          )
        ORDER BY mac.create_time DESC, mac.id DESC
        LIMIT v_limit + 1
    ),
    numbered AS (
        SELECT
            *,
            ROW_NUMBER() OVER (
                ORDER BY create_time DESC, id DESC
            ) AS rn
        FROM filtered
    ),
    page_data AS (
        SELECT *
        FROM numbered
        WHERE rn <= v_limit
    )
    SELECT jsonb_build_object(
        'items',
        COALESCE(
            (
                SELECT jsonb_agg(
                    to_jsonb(pd) - 'rn'
                    ORDER BY pd.create_time DESC, pd.id DESC
                )
                FROM page_data pd
            ),
            '[]'::JSONB
        ),
        'next_cursor',
        CASE
            WHEN (SELECT COUNT(*) FROM numbered) > v_limit
            THEN (
                SELECT id
                FROM page_data
                WHERE rn = v_limit
            )
            ELSE NULL
        END
    )
    INTO v_result;

    RETURN v_result;
END;
$$;