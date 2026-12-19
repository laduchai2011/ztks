package org.kafka_tks_erp.dto.myAdmin;

import java.time.OffsetDateTime;
import java.util.UUID;

public record MyAdminStatisticsMemberDTO(
        UUID id,
        UUID member_account_id,

        Long all_admins,
        Long all_admins_this_week,
        Long all_admins_this_month,
        Long all_admins_last_week,
        Long all_admins_last_month,

        Long joined_admins,
        Long joined_admins_this_week,
        Long joined_admins_this_month,
        Long joined_admins_last_week,
        Long joined_admins_last_month,

        Long refused_admins,
        Long refused_admins_this_week,
        Long refused_admins_this_month,
        Long refused_admins_last_week,
        Long refused_admins_last_month,

        Long invited_admins,
        Long invited_admins_this_week,
        Long invited_admins_this_month,
        Long invited_admins_last_week,
        Long invited_admins_last_month,

        Long required_leave_admins,
        Long required_leave_admins_this_week,
        Long required_leave_admins_this_month,
        Long required_leave_admins_last_week,
        Long required_leave_admins_last_month,

        Long required_resignation_admins,
        Long required_resignation_admins_this_week,
        Long required_resignation_admins_this_month,
        Long required_resignation_admins_last_week,
        Long required_resignation_admins_last_month,

        Long leaved_admins,
        Long leaved_admins_this_week,
        Long leaved_admins_this_month,
        Long leaved_admins_last_week,
        Long leaved_admins_last_month,

        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}