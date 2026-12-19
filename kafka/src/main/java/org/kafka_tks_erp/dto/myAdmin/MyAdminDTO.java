package org.kafka_tks_erp.dto.myAdmin;

import java.time.OffsetDateTime;
import java.util.UUID;

public record MyAdminDTO(
        UUID id,
        String title,
        String content,
        Boolean is_lock,
        Boolean is_delete,
        String office,
        MyAdminType type,
        MyAdminStatus status,
        UUID admin_account_id,
        UUID member_account_id,
        OffsetDateTime update_time,
        OffsetDateTime create_time
) {}