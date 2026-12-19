package org.kafka_tks_erp.dto.myAdmin;

import java.time.OffsetDateTime;
import java.util.UUID;

public record MyAdminStatisticsAdminMemberDTO(
        UUID id,
        UUID admin_account_id,
        UUID member_account_id,

        Long all,
        Long all_this_week,
        Long all_this_month,
        Long all_last_week,
        Long all_last_month,

        Long joined,
        Long joined_this_week,
        Long joined_this_month,
        Long joined_last_week,
        Long joined_last_month,

        Long refused,
        Long refused_this_week,
        Long refused_this_month,
        Long refused_last_week,
        Long refused_last_month,

        Long invited,
        Long invited_this_week,
        Long invited_this_month,
        Long invited_last_week,
        Long invited_last_month,

        Long required_leave,
        Long required_leave_this_week,
        Long required_leave_this_month,
        Long required_leave_last_week,
        Long required_leave_last_month,

        Long required_resignation,
        Long required_resignation_this_week,
        Long required_resignation_this_month,
        Long required_resignation_last_week,
        Long required_resignation_last_month,

        Long leaved,
        Long leaved_this_week,
        Long leaved_this_month,
        Long leaved_last_week,
        Long leaved_last_month,

        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}