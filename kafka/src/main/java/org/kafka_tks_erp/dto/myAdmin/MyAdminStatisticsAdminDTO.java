package org.kafka_tks_erp.dto.myAdmin;

import java.time.OffsetDateTime;
import java.util.UUID;

public record MyAdminStatisticsAdminDTO(
        UUID id,
        UUID admin_account_id,

        Long all_members,
        Long all_members_this_week,
        Long all_members_this_month,
        Long all_members_last_week,
        Long all_members_last_month,

        Long joined_members,
        Long joined_members_this_week,
        Long joined_members_this_month,
        Long joined_members_last_week,
        Long joined_members_last_month,

        Long refused_members,
        Long refused_members_this_week,
        Long refused_members_this_month,
        Long refused_members_last_week,
        Long refused_members_last_month,

        Long invited_members,
        Long invited_members_this_week,
        Long invited_members_this_month,
        Long invited_members_last_week,
        Long invited_members_last_month,

        Long required_leave_members,
        Long required_leave_members_this_week,
        Long required_leave_members_this_month,
        Long required_leave_members_last_week,
        Long required_leave_members_last_month,

        Long required_resignation_members,
        Long required_resignation_members_this_week,
        Long required_resignation_members_this_month,
        Long required_resignation_members_last_week,
        Long required_resignation_members_last_month,

        Long leaved_members,
        Long leaved_members_this_week,
        Long leaved_members_this_month,
        Long leaved_members_last_week,
        Long leaved_members_last_month,

        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}